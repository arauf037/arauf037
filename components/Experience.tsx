"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import Welcome from "./Welcome";
import Nav from "./Nav";
import Timeline from "./sections/Timeline";
import Letter from "./sections/Letter";
import Messages from "./sections/Messages";
import Gallery from "./sections/Gallery";
import Film from "./sections/Film";
import Dua from "./sections/Dua";
import Closing from "./sections/Closing";

export default function Experience() {
  const [opened, setOpened] = useState(false);

  // Keep the page still behind the welcome screen.
  useEffect(() => {
    document.documentElement.style.overflow = opened ? "" : "hidden";
    if (opened) window.scrollTo(0, 0);
    return () => { document.documentElement.style.overflow = ""; };
  }, [opened]);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{!opened && <Welcome key="welcome" onOpen={() => setOpened(true)} />}</AnimatePresence>

      <motion.main
        initial={false}
        animate={{ opacity: opened ? 1 : 0 }}
        transition={{ duration: 0.9, delay: opened ? 0.25 : 0 }}
        aria-hidden={!opened}
        inert={!opened}
        className=""
      >
        <Timeline />
        <Letter />
        <Messages />
        <Gallery />
        <Film />
        <Dua />
        <Closing />
      </motion.main>

      <Nav visible={opened} />
    </MotionConfig>
  );
}
