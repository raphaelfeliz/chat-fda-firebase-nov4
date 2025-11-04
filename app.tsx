import React, { useState, useEffect, useCallback } from 'react';
import { Product, ChatMessage, MessageSender, CurrentQuestion, Facet } from './types';
import { productData } from './product_data';
import { getAIResponseAndFacets } from './services/geminiService';
import Breadcrumbs from './components/Breadcrumbs';
import ChatInterface from './components/ChatInterface';
import FacetQuestion from './components/FacetQuestion';
import ProductResult from './components/ProductResult';

/**
 * A pure function that calculates the next state of the product filtering journey.
 * It determines the currently filtered products, the next question to ask, and whether the flow is finished.
 * @returns An object with the new state.
 */
const calculateNextStep = (
    currentSelectedFacets: Record<string, string | null>,
    currentTempFacets: Record<string, string>,
) => {
    let newSelections = { ...currentSelectedFacets };
    let tempFacetsCopy = { ...currentTempFacets };
    
    const applyFilters = (selections: Record<string, string | null>) => {
        return productData.productCatalog.filter(product => {
            return Object.entries(selections).every(([key, value]) => {
                if (value === null) return true;
                if (key === 'largura') {
                    const [min, max] = value.split('-').map(Number);
                    if (isNaN(min) || isNaN(max)) return true;
                    return product.minLargura < max && min < product.maxLargura;
                }
                return String(product[key]) === value;
            });
        });
    };

    // --- Try to apply any temporarily stored facets ---
    if (Object.keys(tempFacetsCopy).length > 0) {
        let appliedSomethingInLoop;
        do {
            appliedSomethingInLoop = false;
            let currentProducts = applyFilters(newSelections);

            for (const facet of productData.facets) {
                const attribute = facet.attribute;
                const value = tempFacetsCopy[attribute];

                if (newSelections[attribute] === null && value) {
                    const availableOptions = [...new Set(currentProducts.map(p => p[attribute]?.toString()).filter(Boolean))];
                    
                    let matchFound = null;
                    if (availableOptions.includes(value)) {
                        matchFound = value;
                    } else {
                        const potentialMatches = availableOptions.filter(opt => opt.toLowerCase().includes(value.toLowerCase()));
                        if (potentialMatches.length === 1) {
                            matchFound = potentialMatches[0];
                        }
                    }

                    if (matchFound) {
                        newSelections[attribute] = matchFound;
                        delete tempFacetsCopy[attribute];
                        appliedSomethingInLoop = true;
                        break;
                    }
                }
            }
        } while (appliedSomethingInLoop);
    }

    // --- Main loop to find the next question or auto-select ---
    let finalProducts = applyFilters(newSelections);
    for (const facet of productData.facets) {
        if (newSelections[facet.attribute] === null) {
            let availableOptions: string[] = [];
            if (facet.attribute === 'largura') {
                const breakpoints = [...new Set(finalProducts.flatMap(p => [p.minLargura, p.maxLargura]))].sort((a, b) => a - b);
                for (let i = 0; i < breakpoints.length - 1; i++) {
                    const min = breakpoints[i];
                    const max = breakpoints[i + 1];
                    if (min < max) {
                        // FIX: Corrected a typo from `product.maxLargura` to `p.maxLargura` to use the correct variable from the `.some()` callback.
                        const hasProductsInRange = finalProducts.some(p => p.minLargura < max && min < p.maxLargura);
                        if (hasProductsInRange) {
                            availableOptions.push(`${min}-${max}`);
                        }
                    }
                }
            } else {
                availableOptions = [...new Set(finalProducts.map(p => p[facet.attribute]?.toString()).filter(v => v !== null && v !== undefined))] as string[];
            }

            if (availableOptions.length === 1) {
                newSelections[facet.attribute] = availableOptions[0];
                finalProducts = applyFilters(newSelections);
            } else if (availableOptions.length > 1) {
                return {
                    newSelections,
                    newTempFacets: tempFacetsCopy,
                    filteredProducts: finalProducts,
                    nextQuestion: { facet, options: availableOptions },
                    isFinished: false,
                };
            }
        }
    }

    return {
        newSelections,
        newTempFacets: tempFacetsCopy,
        filteredProducts: finalProducts,
        nextQuestion: null,
        isFinished: true,
    };
};


const App: React.FC = () => {
    const initialFacets = productData.facets.reduce((acc, facet) => {
        acc[facet.attribute] = null;
        return acc;
    }, {} as Record<string, string | null>);

    const [selectedFacets, setSelectedFacets] = useState<Record<string, string | null>>(initialFacets);
    const [tempExtractedFacets, setTempExtractedFacets] = useState<Record<string, string>>({});
    const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
        { sender: MessageSender.BOT, text: "Olá! Sou um assistente especialista em esquadrias de alumínio. Como posso ajudar você com portas e janelas?" }
    ]);
    const [currentQuestion, setCurrentQuestion] = useState<CurrentQuestion | null>(null);
    const [filteredProducts, setFilteredProducts] = useState<Product[]>(productData.productCatalog);
    const [isFinished, setIsFinished] = useState(false);
    const [isLoadingAI, setIsLoadingAI] = useState(false);
    const [showTalkToHuman, setShowTalkToHuman] = useState(false);
    const [activeView, setActiveView] = useState<'assistant' | 'chat'>('assistant');

    const processStateTransition = useCallback((
        currentSelections: Record<string, string | null>,
        currentTemp: Record<string, string>
    ) => {
        const {
            newSelections,
            newTempFacets,
            filteredProducts,
            nextQuestion,
            isFinished
        } = calculateNextStep(currentSelections, currentTemp);

        setSelectedFacets(newSelections);
        setTempExtractedFacets(newTempFacets);
        setFilteredProducts(filteredProducts);
        setCurrentQuestion(nextQuestion);
        setIsFinished(isFinished);

        return { nextQuestion };
    }, []);

    // This effect runs once on mount to calculate the initial state and post the first question.
    useEffect(() => {
        const { nextQuestion } = processStateTransition(initialFacets, {});
        if (nextQuestion) {
            const firstQuestionMessage: ChatMessage = {
                sender: MessageSender.BOT,
                text: nextQuestion.facet.title
            };
            setChatHistory(prev => [...prev, firstQuestionMessage]);
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);


    const handleSelectOption = (attribute: string, value: string) => {
        const currentSelectionsWithNewOption = { ...selectedFacets, [attribute]: value };

        const { nextQuestion } = processStateTransition(currentSelectionsWithNewOption, tempExtractedFacets);
        
        if (nextQuestion) {
            let questionText = nextQuestion.facet.title;
            if (nextQuestion.facet.attribute === 'largura') {
                questionText = "Escolha uma largura nas opções em roxo.";
            }
            const questionMessage: ChatMessage = { sender: MessageSender.BOT, text: questionText };
            setChatHistory(prev => [...prev, questionMessage]);
        }
    };

    const handleSendMessage = async (message: string) => {
        const userMessage: ChatMessage = { sender: MessageSender.USER, text: message };
        setChatHistory(prev => [...prev, userMessage]);

        if (currentQuestion) {
            const { facet, options } = currentQuestion;
            const normalizedMessage = message.trim().toLowerCase();
            const matchedOption = options.find(option => {
                const label = facet.options.labelMap?.[option];
                return option.toLowerCase() === normalizedMessage || (label && label.toLowerCase() === normalizedMessage);
            });
            if (matchedOption) {
                // If a text response matches an option, apply it and switch to the assistant view
                handleSelectOption(facet.attribute, matchedOption);
                setActiveView('assistant');
                return;
            }
        }

        setIsLoadingAI(true);

        const availableFacets = productData.facets.filter(f => selectedFacets[f.attribute] === null);
        const { knowledgeBaseAnswer, humanHandoffMessage, extractedFacets, talkToHuman } = await getAIResponseAndFacets(message, availableFacets, filteredProducts);
        
        const futureTempFacets = { ...tempExtractedFacets, ...extractedFacets };
        
        const { nextQuestion } = processStateTransition(selectedFacets, futureTempFacets);

        setIsLoadingAI(false);

        // --- Sequential Message Posting Logic ---
        const messageQueue: string[] = [];

        // 1. Add knowledge base answer
        if (knowledgeBaseAnswer) {
            messageQueue.push(knowledgeBaseAnswer);
        }

        // 2. Add the next deterministic question
        if (nextQuestion) {
            let questionText = nextQuestion.facet.title;
            // Special handling for width question to be more user-friendly
             if (nextQuestion.facet.attribute === 'largura') {
                const larguraKeywords = ['largura', 'larg', 'medida', 'tamanho', ' cm', ' m', 'metro', 'centímetro'];
                const containsNumber = /\d/.test(message);
                const isLarguraQuery = larguraKeywords.some(keyword => message.toLowerCase().includes(keyword));
                 if (containsNumber && isLarguraQuery) {
                     questionText = "Sua seleção de medida foi aplicada. Escolha uma das faixas de largura disponíveis.";
                 }
            }
            messageQueue.push(questionText);
        }

        // 3. Add the human handoff message
        if (talkToHuman && humanHandoffMessage) {
            messageQueue.push(humanHandoffMessage);
        }

        // --- Deliver messages with a delay ---
        if (messageQueue.length > 0) {
            const sendQueuedMessages = (index = 0) => {
                if (index >= messageQueue.length) return;

                const messageText = messageQueue[index];
                
                if (talkToHuman && messageText === humanHandoffMessage) {
                    setShowTalkToHuman(true);
                }

                const botMessage: ChatMessage = { sender: MessageSender.BOT, text: messageText };
                setChatHistory(prev => [...prev, botMessage]);

                setTimeout(() => sendQueuedMessages(index + 1), 750);
            };
            sendQueuedMessages();
        }
    };

    const handleBreadcrumbClick = (facetIndex: number) => {
        if (facetIndex === -1) {
            setShowTalkToHuman(false);
            setChatHistory([
                { sender: MessageSender.BOT, text: "Busca reiniciada. Vamos começar de novo!" }
            ]);

            const { nextQuestion } = processStateTransition(initialFacets, {});
            if (nextQuestion) {
                 setChatHistory(prev => [...prev, { sender: MessageSender.BOT, text: nextQuestion.facet.title }]);
            }

            return;
        }

        const newSelectedFacets = { ...selectedFacets };
        for (let i = facetIndex + 1; i < productData.facets.length; i++) {
            const facetAttribute = productData.facets[i].attribute;
            newSelectedFacets[facetAttribute] = null;
        }
        
        processStateTransition(newSelectedFacets, {});
    };

    const generateWhatsAppLink = useCallback(() => {
        let message = "Olá, gostaria de falar com um especialista sobre um produto com as seguintes características:";
        let hasFacets = false;
        
        const friendlyFacetTitles: Record<string, string> = {
            'categoria': 'Tipo',
            'sistema': 'Sistema',
            'persiana': 'Persiana',
            'persianaMotorizada': 'Automação',
            'material': 'Material',
            'largura': 'Largura',
            'folhasNumber': 'Nº de Folhas',
        };

        productData.facets.forEach(facet => {
            const value = selectedFacets[facet.attribute];
            if (value) {
                hasFacets = true;
                const labelMap = facet.options.labelMap || {};
                const breadcrumbMap = facet.options.breadcrumbLabelMap || {};
                
                let displayValue = breadcrumbMap[value] || labelMap[value] || value;

                if (facet.attribute === 'largura') {
                    displayValue = `${value.replace('-', ' a ')}m`;
                } else if (facet.attribute === 'folhasNumber') {
                    displayValue = `${value} Folha(s)`;
                }

                const title = friendlyFacetTitles[facet.attribute] || facet.title;
                message += `\n- ${title}: ${displayValue}`;
            }
        });

        if (!hasFacets) {
            message = "Olá, gostaria de falar com um especialista da Fábrica do Alumínio.";
        }

        const phone = "5511976810216";
        return `https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(message)}`;
    }, [selectedFacets]);

    const handleTalkToHumanClick = () => {
        const url = generateWhatsAppLink();
        window.open(url, '_blank', 'noopener,noreferrer');
    };
    
    const showProductView = isFinished || (filteredProducts.length > 0 && currentQuestion === null);

    const renderAssistantView = () => (
        <div className="flex flex-col flex-grow min-h-0">
            <Breadcrumbs facets={productData.facets} selectedFacets={selectedFacets} onBreadcrumbClick={handleBreadcrumbClick} />
            <div className="flex-grow min-h-0">
                 {showProductView ? (
                    <ProductResult products={filteredProducts} />
                ) : currentQuestion ? (
                    <FacetQuestion question={currentQuestion} onSelectOption={handleSelectOption} products={filteredProducts} />
                ) : (
                    <div className="p-6 bg-gray-800 h-full flex items-center justify-center">
                        <p className="text-gray-400">Carregando a próxima pergunta...</p>
                    </div>
                )}
            </div>
        </div>
    );

    const renderChatView = () => (
         <ChatInterface 
            messages={chatHistory} 
            onSendMessage={handleSendMessage} 
            isLoading={isLoadingAI}
            showTalkToHumanButton={showTalkToHuman}
            onTalkToHumanClick={handleTalkToHumanClick}
        />
    );

    return (
        <div className="w-full h-screen bg-gray-800 text-white flex flex-col">
            <header className="flex items-center p-4 bg-[#14293D] border-b border-gray-700 flex-shrink-0 sticky top-0 z-10">
                <div className="flex items-center">
                    <img src="https://fabricadoaluminio.com.br/layout/favicon.ico" alt="Favicon da Fábrica do Alumínio" className="w-6 h-6 mr-3" />
                    <h1 className="text-base font-bold text-white" style={{ fontSize: '0.9rem' }}>Especialista da Fábrica</h1>
                </div>
                <button
                    onClick={() => setActiveView(activeView === 'assistant' ? 'chat' : 'assistant')}
                    className="flex items-center gap-1.5 text-left text-sm leading-tight font-semibold text-white bg-gray-700 hover:bg-indigo-700 px-3 py-2 rounded-md transition-colors ring-1 ring-white/30"
                    style={{ marginLeft: '14px', padding: '3px' }}
                >
                    {activeView === 'assistant' ? (
                        <>
                            <span style={{ fontSize: '2em' }}>💬</span>
                            <span>
                                Fale<br/>Agora
                            </span>
                        </>
                    ) : (
                        <>
                            <span style={{ fontSize: '2em' }}>🪟</span>
                            <span>
                                Filtrar<br/>produtos
                            </span>
                        </>
                    )}
                </button>
            </header>

            <main className="flex-grow min-h-0">
                {activeView === 'assistant' ? renderAssistantView() : renderChatView()}
            </main>
        </div>
    );
};

export default App;