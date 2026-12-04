"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Reveal } from "./Reveal";

const faqs = [
  {
    q: "How do you decide what to offer?",
    a: "We look at recent comparable sales in your exact Philadelphia neighborhood, the current condition of the property, and the estimated cost of any needed repairs. We then present a transparent, written cash offer.",
  },
  {
    q: "Do I have to accept your cash offer?",
    a: "Never. Our offers are 100% no-obligation. Take your time, compare your options, and only move forward if the offer and timeline work for you.",
  },
  {
    q: "Do I need to repair my house before selling?",
    a: "No. We buy houses completely as-is—whether it needs a new roof, updated electrical, foundation work, or just a full cleanout.",
  },
  {
    q: "How quickly can I sell my house?",
    a: "We can close in as little as 14 days, or on a later date that fits your move. Because we pay cash, there are no bank underwriting delays.",
  },
  {
    q: "What types of properties do you buy?",
    a: "We buy single-family rowhomes, twins, duplexes, triplexes, multi-family buildings, condos, and vacant land across Greater Philadelphia.",
  },
  {
    q: "Can I sell a house that's in pre-foreclosure?",
    a: "Yes. Selling for cash before the auction date can help you pay off the mortgage, protect your credit, and walk away with any remaining equity.",
  },
  {
    q: "Do you buy inherited houses?",
    a: "Yes. We regularly work with families going through probate or settling an estate, and we can purchase the home with belongings still inside.",
  },
  {
    q: "Does a lien or unpaid taxes stop the sale?",
    a: "Usually no. The title company can pay off municipal liens, L&I fines, or back taxes directly from the sale proceeds at closing.",
  },
  {
    q: "What if the house has tenants in it?",
    a: "We buy tenant-occupied properties all the time—whether the tenants are on a current lease, month-to-month, or behind on rent.",
  },
  {
    q: "Are you real estate agents?",
    a: "No. We are direct cash home buyers, not agents. That means you pay zero commissions and zero listing fees.",
  },
  {
    q: "What areas do you buy in?",
    a: "We buy throughout Philadelphia County as well as Delaware, Montgomery, Bucks, and Chester Counties.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="bg-cream-deep/50 py-16 text-ink sm:py-24 scroll-mt-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center">
            <p className="text-xs font-semibold tracking-wider text-gold uppercase">
              Straight Answers
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
              Questions sellers actually ask.
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 space-y-3">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <Reveal key={item.q} delay={idx * 0.02}>
                <div className="overflow-hidden rounded-sm border border-cream-deep bg-white transition-colors hover:border-gold/70">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                  >
                    <h3 className="font-display text-base font-semibold text-navy sm:text-lg">
                      {item.q}
                    </h3>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-gold transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.3,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-cream-deep/70 px-6 py-4 text-sm leading-relaxed text-ink-muted">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
