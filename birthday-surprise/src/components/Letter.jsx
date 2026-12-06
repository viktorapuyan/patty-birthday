
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Heart, X } from "lucide-react";

function Letter() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="letter" className="letter-section">
      <span className="section-label">SOMETHING FROM MY HEART</span>

      <h2>A little letter for you</h2>

      <p className="letter-description">
        There are things I want you to know.
      </p>

      <motion.div
        className="envelope"
        whileHover={{ y: -5 }}
      >
        <Mail size={55} />

        <p>Wowza a letter?! ♡</p>

        <button
          className="letter-button"
          onClick={() => setIsOpen(true)}
        >
          Open your letter 
        </button>
      </motion.div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="letter-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
          >
            <motion.article
              className="letter-paper"
              initial={{ y: 40, scale: 0.95 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 30, scale: 0.95 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                className="letter-close"
                onClick={() => setIsOpen(false)}
                aria-label="Close letter"
              >
                <X />
              </button>

              <Heart className="letter-heart" />

              <h3>Dear Patty,</h3>

              <div className="letter-content">
                <p>
                  Happy 24th Birtday my love!

                  May your special day start out stress-free because it's a monday after all. How I wish that I can treat you for something to eat baby ko, pero kulang lang ako sa sa budget ahaha. 
                  I hope you like my website that I built, this is the "side project" that I've been working on for the past few days lol.
                  I just want to make you feel special and loved on your birthday, kahit na hindi tayo magkasama sa araw na ito. I love you so much baby ko, and I hope that this birthday will be a memorable one for you.
                  Here's to more birthdays to come and I hope in the near future we get to spend your birthday together. 
                </p>
              </div>

              <p className="letter-signature">
                With love, always<br />              Gelo
              </p>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default Letter;
