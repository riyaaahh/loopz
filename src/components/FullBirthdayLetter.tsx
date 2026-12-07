"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState, type ReactNode } from "react";
import { RibbonBow } from "./CuteSurprises";

interface LetterChapter {
  id: string;
  tab: string;
  title: string;
  paragraphs: ReactNode[];
}

const LETTER_CHAPTERS: LetterChapter[] = [
  {
    id: "opening",
    tab: "01 · Birthday Girl 💗",
    title: "My Kunjeee, My Forever Favourite",
    paragraphs: [
      <span key="p1" className="letter-highlight-line">
        Happiest Birthday to my Kunjeee, Nte Muthuppodyee, Nte Svarnakkatteee, and my forever favourite person!!😭🫀💗
      </span>,
      "Ahhh, where should I even begin?🥹 Today is all about the girl who unknowingly became the most beautiful part of my life. The girl who makes my ordinary days special, my happiest moments even happier, and my heart feel something that words can never fully explain.🤍",
      "Sometimes I still wonder how a random girl who entered our 9th class became someone I can't imagine my future without!😭 From those little glances to our first conversations, from being strangers to becoming best friends, and from best friends to what we are today... every little step has a special place in my heart.🫂❤️",
      "If someone asks me what my favourite part of life is, I wouldn't think twice before saying YOU!🫵🏻 Because having you beside me is something I never want to take for granted. You aren't just someone I love; you're my happiness, my comfort, my favourite headache, and the person I want to share every little moment with.😚💕",
      "You know what? I don't think you realise how much happiness you bring into my life. Even your smallest actions mean the world to me. The way you look at me, the way you come running during breaks just to spend a few minutes with me, the way you hold my hands, and those little moments when you forget everything else and give me your attention... AHHH, HOW CAN SOMEONE BE THIS CUTE?!😭🫶🏻",
      "And those hugs!! Don't even get me started on them.🫂 Every hug from you feels like I'm exactly where I'm supposed to be. I wish I could pause those moments and stay there forever.🥹❤️‍🩹",
    ],
  },
  {
    id: "always-us",
    tab: "02 · Us & Prayers 🤲🏻",
    title: "Choosing Us, Every Single Time",
    paragraphs: [
      "I know we aren't perfect. We have our silly arguments, unnecessary misunderstandings, and those moments when I probably test your patience more than I should.😁 But one thing I absolutely love about us is that we never give up on each other. Even when things get difficult, you somehow find a way to bring us back together. Thank you for choosing us, even on the days when I'm difficult to handle.😭💗",
      "And remember, no matter how many times we fight, you're still my favourite person to annoy, irritate, tease, and love endlessly!😌🤌🏻",
      "I wish I could explain how much I missed you during all those days we were apart. There were so many moments when I wished you were beside me, just to tell you something silly or simply hold your hand. Distance made me realise one thing: no matter where I go, a part of my heart will always be waiting to come back to you.🥹🫀",
      "And now, on your special day, I have just one little wish. May Allah fill your life with endless happiness, good health, success, peace, and everything your beautiful heart desires. May He protect your smile from every sadness and guide you towards all the beautiful things you deserve.🤲🏻🤍",
    ],
  },
  {
    id: "turning-18",
    tab: "03 · Big Kid 18 🎀",
    title: "From 2nd Class Till Now",
    paragraphs: [
      <>
        From now on, you&apos;re not a little kid anymore, you&apos;re a big kid now 😭💗
        <br />
        Be mature in how you talk and behave 😉 Don&apos;t let anyone insult you, and you don&apos;t insult anyone 📉
        <br />
        Don&apos;t blindly trust anyone, people are not always as they seem. Don&apos;t overthink, everyone is temporary 🙂🤌🏻
        <br />
        This time will pass, everyone will leave one day 🙂🫀 But I have told you this many times, now you&apos;re 18, so saying once again 😘🎀
        <br />
        From 2nd class till now, you are my little baby 😌🎀
        <br />
        But I will be there 😭🫶🏻 Always look at me 😉✌🏻 I will always be with you, in all our memories 😌🤍
        <br />
        For everything, for every problem, I will always be with you, my loveee😭💗🫶🏻
      </>,
    ],
  },
  {
    id: "five-years",
    tab: "04 · 5 Years 🫀",
    title: "Five Years & Our Future Home",
    paragraphs: [
      <>
        <em className="letter-em">Ahhh, can you believe it&apos;s already been 5 YEARS of US?!😭🫀</em>{" "}
        Five beautiful years of loving each other, creating memories, sharing secrets, having silly conversations, stealing little moments together and making memories that I wish I could relive a thousand times!🥹 From our school days to all the little romantic moments we&apos;ve shared, from those secret glances to holding hands, from those cute hugs to the times we couldn&apos;t stop smiling just by looking at each other... every single memory is precious to me.🤍 We&apos;ve had moments when we laughed until we couldn&apos;t anymore, moments when we missed each other terribly, and moments when just being together was enough to make the whole day special. And honestly, if I could go back and live these five years again, I would still choose you in every single moment!😘💗
      </>,
      <>
        <em className="letter-em">But you know what makes these five years even more special?</em>{" "}
        It&apos;s not just the happy moments; it&apos;s also everything we&apos;ve faced together. We&apos;ve had so many problems, misunderstandings, unnecessary fights and situations where things went completely wrong. Sometimes we didn&apos;t understand each other, sometimes our egos came in between, and sometimes I was the reason behind our problems too!😁 But no matter how complicated things became, you were always the one who tried to sort everything out. You never let our little misunderstandings become bigger than our love. You kept bringing us back together, even when things weren&apos;t easy. I honestly don&apos;t know how you manage to handle all my nonsense and still love me the same way!😭 Thank you for being patient with me, for understanding me, and most importantly, for never giving up on us. I hope we continue choosing each other even when life gets difficult. Because I don&apos;t want a perfect relationship; I just want YOU and a lifetime of figuring things out together.🫂❤️‍🩹
      </>,
      <>
        And one more thing, my Kunjeee... Someday, I want us to look back at these school-day memories while sitting together in our own little home. I want to marry you, build a beautiful life with you, travel with you, fight over silly things with you, and eventually have our two little{" "}
        <em className="letter-em">babbyy</em> running around us.👨‍👩‍👧‍👦💌
      </>,
    ],
  },
  {
    id: "forever-loopzz",
    tab: "05 · Forever Loopzz 💍",
    title: "Every Version of You",
    paragraphs: [
      "I want to be there for every version of you. The happy you, the sad you, the angry you, the confused you, and even the sleepy you who doesn't know what's happening around her!😭 I'll celebrate your achievements, support your dreams, hold your hand through difficult days, and remind you every single day how precious you are to me.❤️‍🩹",
      <>
        And please remember one thing, my Podiyee, you&apos;ll never have to face anything alone as long as I&apos;m here. I&apos;ll always be your biggest supporter, your personal entertainer, your permanent headache, and your one and only{" "}
        <em className="letter-em">Loopzz</em>!😌✊🏻🌝 I want to be the person you run to whenever you&apos;re happy, whenever you&apos;re sad, and whenever you simply need someone beside you. I promise to keep annoying you, making you laugh, pampering you and loving you in all the little ways I can.😭💗
      </>,
      "Lastly, I don't know what the future has planned for us, but I genuinely hope it has a lifetime of togetherness waiting for us. I don't just want to be a part of your birthdays; I want to be there for all the ordinary days in between them too. Because loving you isn't something I want to do just for special occasions. It's something I want to do every single day.🥹💗",
      <span key="elaathi" className="letter-highlight-line">
        Happy Birthday once again, Nte Elaathipodyeeee!!😭🫂
      </span>,
      "Keep smiling, keep being the little pagal you are, and never stop being my favourite girl. I LOVE YOU MORE THAN THESE WORDS COULD EVER EXPRESS!!🫀😘",
      <span key="sign" className="letter-signoff-line">
        Forever your Dhiluhh, your Loopzz, and hopefully your hubby someday!!😌💍❤️
      </span>,
    ],
  },
];

interface FullBirthdayLetterProps {
  onSendHug: () => void;
}

export function FullBirthdayLetter({ onSendHug }: FullBirthdayLetterProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [readAll, setReadAll] = useState(false);
  const [hugSent, setHugSent] = useState(false);

  const activeChapter = LETTER_CHAPTERS[activeIdx];
  const progress = ((activeIdx + 1) / LETTER_CHAPTERS.length) * 100;

  const handleHugClick = () => {
    setHugSent(true);
    onSendHug();
  };

  return (
    <section
      id="full-letter"
      style={{
        maxWidth: 1020,
        margin: "0 auto",
        padding: "56px clamp(16px, 4vw, 40px) 72px",
      }}
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        style={{ textAlign: "center", marginBottom: 28 }}
      >
        <span className="cute-pill butter" style={{ marginBottom: 12 }}>
          💌 From Dhiluhh · Loopzz ♥
        </span>
        <h2
          className="font-italiana"
          style={{
            fontSize: "clamp(34px, 5.5vw, 66px)",
            margin: 0,
            lineHeight: 1.05,
            color: "var(--fg)",
          }}
        >
          Everything I Wanted To Say
        </h2>
        <p
          className="font-great-vibes"
          style={{
            margin: "4px 0 0",
            fontSize: "clamp(26px, 3.2vw, 38px)",
            color: "var(--accent2)",
          }}
        >
          read this slowly, my Kunjeee ♥
        </p>
      </motion.div>

      {/* Controls Bar */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          marginBottom: 22,
        }}
      >
        {!readAll &&
          LETTER_CHAPTERS.map((chap, idx) => {
            const isActive = idx === activeIdx;
            return (
              <motion.button
                key={chap.id}
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveIdx(idx)}
                style={{
                  padding: "8px 15px",
                  borderRadius: 999,
                  border: isActive
                    ? "1.5px solid var(--accent2)"
                    : "1px solid rgba(240, 140, 168, 0.35)",
                  background: isActive
                    ? "linear-gradient(135deg, #f49ab4, #df6c8f)"
                    : "rgba(255, 255, 255, 0.88)",
                  color: isActive ? "#fff" : "var(--fg-soft)",
                  fontSize: 12.5,
                  fontWeight: 700,
                  cursor: "pointer",
                  boxShadow: isActive
                    ? "0 8px 20px rgba(223, 108, 143, 0.28)"
                    : "0 4px 12px rgba(176, 86, 114, 0.06)",
                }}
              >
                {chap.tab}
              </motion.button>
            );
          })}

        <motion.button
          type="button"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setReadAll((prev) => !prev)}
          style={{
            padding: "8px 16px",
            borderRadius: 999,
            border: "1.5px dashed rgba(211, 93, 130, 0.45)",
            background: readAll ? "#ffeaf0" : "#fffdf6",
            color: "var(--accent2)",
            fontSize: 12.5,
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          {readAll ? "Paged View 📖" : "Read All Together ✨"}
        </motion.button>
      </div>

      {/* Stationery Card */}
      <div className="storybook-letter-card">
        <span className="washi-tape left sage" style={{ top: -12, left: 26, transform: "rotate(-12deg)" }} />
        <span className="washi-tape right butter" style={{ top: -12, right: 26, transform: "rotate(10deg)" }} />

        {!readAll ? (
          <>
            {/* Top Progress Ribbon */}
            <div style={{ marginBottom: 22 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 8,
                  fontSize: 11.5,
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "var(--mut)",
                }}
              >
                <span>{activeChapter.tab}</span>
                <span>
                  Page {activeIdx + 1} of {LETTER_CHAPTERS.length} ♥
                </span>
              </div>
              <div
                style={{
                  height: 6,
                  borderRadius: 999,
                  background: "rgba(240, 140, 168, 0.18)",
                  overflow: "hidden",
                }}
              >
                <motion.div
                  animate={{ width: `${progress}%` }}
                  transition={{ type: "spring", stiffness: 180, damping: 22 }}
                  style={{
                    height: "100%",
                    borderRadius: 999,
                    background: "linear-gradient(90deg, #88b38f, #e87a9a, #e3af57)",
                  }}
                />
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeChapter.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
                  <RibbonBow width={38} />
                  <h3
                    className="font-cormorant"
                    style={{
                      margin: 0,
                      fontSize: "clamp(24px, 3.2vw, 34px)",
                      fontStyle: "italic",
                      fontWeight: 600,
                      color: "var(--accent2)",
                    }}
                  >
                    {activeChapter.title}
                  </h3>
                </div>

                <div className="storybook-paragraphs">
                  {activeChapter.paragraphs.map((para, pIdx) => (
                    <motion.p
                      key={pIdx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: pIdx * 0.05 }}
                      className="storybook-p"
                    >
                      {para}
                    </motion.p>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Page Navigation */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 12,
                marginTop: 28,
                paddingTop: 18,
                borderTop: "1px dashed rgba(240, 140, 168, 0.36)",
              }}
            >
              <button
                type="button"
                disabled={activeIdx === 0}
                onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
                style={{
                  padding: "9px 18px",
                  borderRadius: 999,
                  border: "1px solid rgba(240, 140, 168, 0.4)",
                  background: activeIdx === 0 ? "rgba(255,255,255,0.5)" : "#fff",
                  color: activeIdx === 0 ? "var(--mut)" : "var(--fg)",
                  fontSize: 13,
                  fontWeight: 700,
                  cursor: activeIdx === 0 ? "not-allowed" : "pointer",
                  opacity: activeIdx === 0 ? 0.5 : 1,
                }}
              >
                ← Previous Page
              </button>

              {activeIdx < LETTER_CHAPTERS.length - 1 ? (
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setActiveIdx((i) => Math.min(LETTER_CHAPTERS.length - 1, i + 1))}
                  style={{
                    padding: "10px 22px",
                    borderRadius: 999,
                    border: "1.5px solid #fff",
                    background: "linear-gradient(135deg, #f49ab4, #df6c8f)",
                    color: "#fff",
                    fontSize: 13.5,
                    fontWeight: 700,
                    cursor: "pointer",
                    boxShadow: "0 8px 20px rgba(223, 108, 143, 0.3)",
                  }}
                >
                  Next Page → ♥
                </motion.button>
              ) : (
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={handleHugClick}
                  style={{
                    padding: "10px 22px",
                    borderRadius: 999,
                    border: "1.5px solid #fff",
                    background: "linear-gradient(135deg, #f49ab4, #df6c8f)",
                    color: "#fff",
                    fontSize: 13.5,
                    fontWeight: 700,
                    cursor: "pointer",
                    boxShadow: "0 8px 20px rgba(223, 108, 143, 0.3)",
                  }}
                >
                  {hugSent ? "Hug Sent to Dhiluhh! 🫂💗" : "Send a Hug Back 🫂♥"}
                </motion.button>
              )}
            </div>
          </>
        ) : (
          /* Continuous Read-All View */
          <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
            {LETTER_CHAPTERS.map((chap, cIdx) => (
              <motion.div
                key={chap.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45 }}
                style={{
                  paddingBottom: cIdx < LETTER_CHAPTERS.length - 1 ? 26 : 0,
                  borderBottom:
                    cIdx < LETTER_CHAPTERS.length - 1
                      ? "1px dashed rgba(240, 140, 168, 0.36)"
                      : "none",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                  <span className="toc-num">{`0${cIdx + 1}`}</span>
                  <h3
                    className="font-cormorant"
                    style={{
                      margin: 0,
                      fontSize: "clamp(23px, 3vw, 32px)",
                      fontStyle: "italic",
                      fontWeight: 600,
                      color: "var(--accent2)",
                    }}
                  >
                    {chap.title}
                  </h3>
                </div>
                <div className="storybook-paragraphs">
                  {chap.paragraphs.map((para, pIdx) => (
                    <p key={pIdx} className="storybook-p">
                      {para}
                    </p>
                  ))}
                </div>
              </motion.div>
            ))}

            <div style={{ textAlign: "center", paddingTop: 8 }}>
              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.94 }}
                onClick={handleHugClick}
                className="tap-btn"
                style={{ margin: 0, fontSize: 25, padding: "8px 30px" }}
              >
                {hugSent ? "HUG RECEIVED BY DHILUHH! 🫂💗" : "SEND A HUG BACK 🫂♥"}
              </motion.button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
