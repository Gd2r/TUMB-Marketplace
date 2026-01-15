import { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { Listing, Order, Report } from '../data/mock';

export type FlowId = 'none' | 'buy' | 'sell' | 'search' | 'compare' | 'report' | 'recommendation' | 'manage';

export interface ChatMessage {
  id: string;
  text: string;
  isOwn: boolean;
  senderName?: string;
  cardType?: 'order_summary' | 'listing_preview' | 'comparison' | 'search_results' | 'quick_actions';
  cardData?: any;
}

export function useChatFlow() {
  const { listings, createOrder, createReport, createListing, sessionUser, updateListing } = useAppStore();
  const currentUser = sessionUser();

  const [messages, setMessages] = useState<ChatMessage[]>([
    { 
      id: '0', 
      text: 'Type: Buy, Sell, Search, Compare, Recommendation, Report, Manage', 
      isOwn: false, 
      senderName: 'TUMB Bot' 
    },
    { 
      id: '1', 
      text: 'Welcome back! 🎓 How can I help you find what you need today? Here are some quick actions for you.', 
      isOwn: false, 
      senderName: 'TUMB Bot',
      cardType: 'quick_actions'
    },
  ]);

  const [activeFlow, setActiveFlow] = useState<FlowId>('none');
  const [step, setStep] = useState<string>('');
  const [flowData, setFlowData] = useState<Record<string, any>>({});

  const pushMessage = (msg: Omit<ChatMessage, 'id'>) => {
    setMessages(prev => [...prev, { ...msg, id: Date.now().toString() + Math.random() }]);
  };

  const pushBot = (text: string, cardType?: ChatMessage['cardType'], cardData?: any) => {
    pushMessage({ text, isOwn: false, senderName: 'TUMB Bot', cardType, cardData });
  };

  const pushUser = (text: string) => {
    pushMessage({ text, isOwn: true });
  };

  const resetFlow = () => {
    setActiveFlow('none');
    setStep('');
    setFlowData({});
  };

  const finishFlow = () => {
    resetFlow();
    pushBot("Done. Anything else? (Buy/Sell/Search/Compare/Recommendation/Report/Manage)");
  };

  const handleInput = (rawText: string) => {
    pushUser(rawText);
    
    // Slight delay to simulate bot typing
    setTimeout(() => {
      const text = rawText.trim().toLowerCase();

      // Check for suspended status
      if (currentUser?.status === 'suspended') {
        if (['buy', 'purchase', 'order', 'sell', 'post', 'list', 'listing'].some(w => text.includes(w))) {
          pushBot("Your account is currently suspended. You cannot buy or sell items.");
          return;
        }
      }
      
      // Global commands
      if (['menu', 'back', 'cancel'].includes(text)) {
        resetFlow();
        pushBot("Choose an action: Buy, Sell, Search, Compare, Recommendation, Report, Manage.");
        return;
      }

      if (activeFlow === 'none') {
        if (['buy', 'purchase', 'order'].includes(text)) {
          setActiveFlow('buy'); setStep('buy.postId');
          pushBot("Enter the Post ID you want to purchase:");
        } else if (['sell', 'post', 'list', 'listing'].includes(text)) {
          setActiveFlow('sell'); setStep('sell.title');
          pushBot("Great! Let's get your item listed. What is the title?");
        } else if (['search', 'find', 'browse'].includes(text)) {
          setActiveFlow('search'); setStep('search.category');
          pushBot("Please choose a category (Books, Lab equipment, Electronics, All)");
        } else if (['compare', 'vs'].includes(text)) {
          setActiveFlow('compare'); setStep('compare.first');
          pushBot("I can help you compare items! First, please enter the Post ID of the first item.");
        } else if (['report', 'scam', 'problem'].includes(text)) {
          setActiveFlow('report'); setStep('report.postId');
          pushBot("To help us maintain a safe community, please enter the Post ID you want to report.");
        } else if (['recommendation', 'recommend', 'suggest', 'suggestions'].includes(text)) {
          setActiveFlow('recommendation'); setStep('rec.confirm');
          pushBot("Get recommendations based on your interest? Type 'yes' to confirm.");
        } else if (['manage', 'manage my posts', 'edit listing', 'my listing'].includes(text)) {
          setActiveFlow('manage'); setStep('manage.show');
          // Grab their first active listing
          const myListing = listings.find(l => l.sellerId === currentUser?.id);
          if (myListing) {
            if (myListing.status === 'REMOVED') {
               pushBot("Your listing has been removed by an admin.");
               finishFlow();
               return;
            }
            setFlowData({ listing: myListing });
            pushBot("Sure! Here's your active listing.", 'listing_preview', myListing);
            setTimeout(() => pushBot("What would you like to update? (price / description)"), 500);
            setStep('manage.choose');
          } else {
            pushBot("You don't have any active listings right now.");
            finishFlow();
          }
        } else {
          pushBot("I can help with: Buy, Sell, Search, Compare, Recommendation, Report, Manage. Type one to begin.");
        }
        return;
      }

      // Handle Active Flow logic
      if (activeFlow === 'buy') {
        if (step === 'buy.postId') {
          const item = listings.find(l => l.id === text);
          if (!item) {
            pushBot("I couldn't find that Post ID. Try again or type 'cancel'.");
          } else if (item.status === 'REMOVED') {
            pushBot("This item is no longer available.");
            finishFlow();
          } else {
            setFlowData(prev => ({ ...prev, item }));
            setStep('buy.note');
            pushBot('Please write a note for the seller (e.g., preferred meeting time/place, negotiation details, contact info, or any other remarks) or type "skip".');
          }
        } else if (step === 'buy.note') {
          const note = text === 'skip' ? '' : rawText;
          const item = flowData.item;
          
          createOrder(item.id, note);
          
          const order: Order = {
            id: Date.now().toString().slice(-5),
            listingId: item.id,
            buyerId: currentUser?.id || '2',
            note,
            status: 'PENDING',
            createdAt: Date.now()
          };
          
          pushBot(`Purchase Order Created!`, 'order_summary', { order, item });
          finishFlow();
        }
      } 
      
      else if (activeFlow === 'sell') {
        if (step === 'sell.title') {
          setFlowData({ title: rawText }); setStep('sell.price');
          pushBot("What is the price?");
        } else if (step === 'sell.price') {
          const parsedPrice = parseFloat(text);
          if (isNaN(parsedPrice)) {
            pushBot("That doesn't look like a valid number. Please enter a numeric price (e.g., 50).");
            return;
          }
          setFlowData(prev => ({ ...prev, price: parsedPrice })); setStep('sell.desc');
          pushBot("Please provide a description");
        } else if (step === 'sell.desc') {
          setFlowData(prev => ({ ...prev, description: rawText })); setStep('sell.category');
          pushBot("What category? (Books, Electronics, Lab equipment)"); 
        } else if (step === 'sell.category') {
          setFlowData(prev => ({ ...prev, category: rawText })); setStep('sell.image');
          pushBot("Please upload or provide a link to a picture of your item.");
        } else if (step === 'sell.image') {
          // For the prototype, we just accept any text as the "image upload" success 
          // and use a random image if they didn't provide a URL
          const imageUri = text.startsWith('http') || text.startsWith('file') ? rawText : `https://picsum.photos/400?random=${Date.now()}`;
          setFlowData(prev => ({ ...prev, image: imageUri })); setStep('sell.confirm');
          pushBot("Type 'yes' to confirm listing, or anything to cancel");
        } else if (step === 'sell.confirm') {
          if (text === 'yes') {
            const newListing = {
              title: flowData.title,
              price: flowData.price,
              description: flowData.description,
              category: flowData.category,
              images: [flowData.image]
            };
            createListing(newListing);
            
            const previewListing: Listing = {
              ...newListing,
              id: Date.now().toString().slice(-4),
              sellerId: currentUser?.id || '2',
              status: 'ACTIVE',
              currency: 'SAR',
              createdAt: Date.now()
            };
            pushBot("Your item has been listed!", 'listing_preview', previewListing);
          } else {
            pushBot("Cancelled.");
          }
          finishFlow();
        }
      } 
      
      else if (activeFlow === 'search') {
        if (step === 'search.category') {
          setFlowData({ category: rawText }); setStep('search.keyword');
          pushBot("What is the name of the item?");
        } else if (step === 'search.keyword') {
          const results = listings.filter(l => 
            l.status !== 'REMOVED' &&
            (flowData.category.toLowerCase() === 'all' || l.category?.toLowerCase().includes(flowData.category.toLowerCase())) &&
            l.title.toLowerCase().includes(text)
          );
          pushBot(`Found ${results.length} items.`, 'search_results', results);
          finishFlow();
        }
      } 
      
      else if (activeFlow === 'compare') {
        if (step === 'compare.first') {
          const item1 = listings.find(l => l.id === text);
          if (item1 && item1.status !== 'REMOVED') {
            setFlowData({ item1 }); setStep('compare.second');
            pushBot("Got it. Now enter the Post ID of the second item.");
          } else pushBot("Post not found or removed. Please enter a valid Post ID (numbers only).");
        } else if (step === 'compare.second') {
          const item2 = listings.find(l => l.id === text);
          if (item2 && item2.status !== 'REMOVED') {
            pushBot("Here is the comparison:", 'comparison', { item1: flowData.item1, item2 });
            finishFlow();
          } else pushBot("Post not found or removed. Please enter a valid Post ID (numbers only).");
        }
      } 
      
      else if (activeFlow === 'report') {
        if (step === 'report.postId') {
          setFlowData({ postId: text }); setStep('report.reason');
          pushBot("Thank you. Now, please type the reason for your report.");
        } else if (step === 'report.reason') {
          createReport(flowData.postId, rawText);
          pushBot("Thanks for the information. Our team will review your report.");
          finishFlow();
        }
      } 
      
      else if (activeFlow === 'recommendation') {
        if (step === 'rec.confirm') {
          if (text === 'yes') {
            const recs = listings.filter(l => l.status !== 'REMOVED').slice(0, 3);
            pushBot("Here are some recommendations for you:", 'search_results', recs);
          } else {
            pushBot("Okay, cancelled.");
          }
          finishFlow();
        }
      } 
      
      else if (activeFlow === 'manage') {
        if (step === 'manage.choose') {
          if (text === 'price') {
            setStep('manage.update_price'); pushBot("Enter new price (numeric):");
          } else if (text === 'description') {
            setStep('manage.update_desc'); pushBot("Enter new description:");
          } else {
            pushBot("Please choose price or description, or type cancel.");
          }
        } else if (step === 'manage.update_price') {
          const parsedPrice = parseFloat(text);
          if (isNaN(parsedPrice)) {
            pushBot("That doesn't look like a valid number. Please enter a numeric price.");
            return;
          }
          updateListing(flowData.listing.id, { price: parsedPrice });
          pushBot("Price updated."); finishFlow();
        } else if (step === 'manage.update_desc') {
          updateListing(flowData.listing.id, { description: rawText });
          pushBot("Description updated."); finishFlow();
        }
      }
    }, 400); // 400ms delay for realism
  };

  return { messages, handleInput, activeFlow, step, resetFlow };
}
