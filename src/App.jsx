import { motion } from "motion/react";
import { forwardRef } from "react";

const boxVariants = {
  visible: { opacity: 1, scale: 1, x: 0 },
  hidden: {
    opacity: 0,
    scale: 1.4,
    x: 100,
    transition: { type: "spring", mass: 0.5, stiffness: 200, damping: 8 },
  },
};
function App() {
  return (
    <div className="bg-base-200 h-dvh w-full p-4 flex gap-2 justify-center">
      <MotionBox
        initial="hidden"
        animate="visible"
        variants={boxVariants}
        whileTap={{ scale: 1.5 }}
        transition={{ type: "spring", mass: 0.5, stiffness: 200, damping: 7 }}
      >
        <p className="hover:cursor-pointer text-center size-32 text-7xl flex justify-center items-center font-extrabold text-primary-content bg-primary border border-base-300 rounded">
          6
        </p>
      </MotionBox>
      <motion.div
        className="size-fit"
        whileTap={{ scale: 1.5 }}
        transition={{ type: "spring", mass: 0.5, stiffness: 200, damping: 7 }}
      >
        <p className="hover:cursor-pointer text-center size-32 text-7xl flex justify-center items-center font-extrabold text-base-content bg-base-200 border border-base-300 rounded">
          7
        </p>
      </motion.div>
    </div>
  );
}

const Box = ({ children, ref }) => {
  return (
    <div ref={ref} className="size-fit">
      {children}
    </div>
  );
};

const MotionBox = motion.create(Box);

export default App;
