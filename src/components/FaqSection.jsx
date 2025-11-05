import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion.jsx";
import Header from "../components/ui/header.jsx";
import { faqs } from "../constant/constant.js";

export default function FaqSection() {
  return (
    <div className="flex flex-col shadow-xl bg-blue-400/20 py-8 md:py-0" id="faq">
      {/* Scoped styles added to this component only to provide a smooth open/close */}
      <style>{`
        /* base for content */
        .faq-accordion .faq-content {
          box-sizing: border-box;
          max-height: 0;
          opacity: 0;
          transform: translateY(-6px);
          overflow: hidden;
          will-change: max-height, opacity, transform;
          transition:
            max-height 420ms cubic-bezier(.2,.8,.2,1),
            opacity 320ms ease,
            transform 360ms cubic-bezier(.2,.8,.2,1);
        }

        /* Support different DOM shapes: target when an ancestor or the content itself has data-state="open" */
        .faq-accordion [data-state="open"] > .faq-content,
        .faq-accordion [data-state="open"] .faq-content,
        .faq-accordion .faq-content[data-state="open"] {
          max-height: 1200px; /* large enough for longest answers; increase if needed */
          opacity: 1;
          transform: none;
        }

        /* small visual polish for the trigger icon rotation */
        .faq-accordion [data-state="open"] .trigger-icon {
          transform: rotate(180deg);
        }
      `}</style>

      <h2 className="px-[30px] h-[80px] text-4xl font-extrabold  flex justify-center items-center relative overflow-hidden w-full text-shadow-lg ">
        Frequelty Asked questions
      </h2>
      <div className="w-full px-[30px] lg:px-[50px] py-8 lg:py-12 relative">
        <div className="max-w-4xl mx-auto">
          {/* added 'faq-accordion' class so the scoped CSS applies only here */}
          <Accordion type="single" collapsible className="w-full space-y-4 faq-accordion">
            {faqs.map((faq, index) => (
              <AccordionItem
                value={`item-${index}`}
                key={index}
                className="rounded-lg shadow-sm border hover:border-blue-400 backdrop-blur-xl overflow-hidden [&[data-state=open]]:border-blue-400  [&[data-state=open]]:bg-blue-400/20  transition-all ease-out duration-400"
              >
                <AccordionTrigger className="px-6 py-4 text-left text-base lg:text-lg font-medium flex justify-between items-center">
                  <span>{faq.question}</span>
                 
                </AccordionTrigger>

                {/* AccordionContent: keep a class 'faq-content' so the scoped CSS animates it */}
                <AccordionContent
                  className="px-6 pb-4 text-[#060606] text-sm lg:text-base leading-relaxed faq-content"
                >
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </div>
  );
}