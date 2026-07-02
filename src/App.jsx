// basic si cheje hai or esase jude huye hai animated.jsx

// import { useRef } from "react";
// import gsap from "gsap";
// import { useGSAP } from "@gsap/react";
// import Animated from "./components/Animated";

// const App = () => {

//   const boxRef = useRef();
//   const containerRef = useRef(null);
//   // const {contextSafe}  =
//   useGSAP(
//     () => {
//       gsap.to(boxRef.current, {
//         x: 900,

//         duration: 1,
//         ease: "expo.out",
//       });
//     },
//     { scope: containerRef, dependencies: [], revertOnUpdate: true },
//   );

//   return (
//     <div ref={containerRef} className=" w-full h-screen bg-black">
//       <div ref={boxRef} className="box h-40 w-32 bg-red-400"></div>
//       {/* <button onClick={contextSafe(()=>{

//        })}></button> */}

//       <Animated>
//         <div className="box1 h-40 w-32 bg-red-400"></div>
//       </Animated>
//       <Animated>
//         <div className="box1 h-40 w-32 bg-blue-400"></div>
//       </Animated>
//     </div>
//   );
// };

// export default App;

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const App = () => {
  const boxRef = useRef([]);
  const containerRef = useRef(null);

  useGSAP(
    () => {
      gsap.to(boxRef.current, {
        x: 900,
        duration: 1,
        repeat: -1,
        yoyo: true,
        ease: "power3.inOut",
        delay: 0.5,
        stagger: {
          each: 0.04,
          from: "start",
        },
      });
    },
    { scope: containerRef.current, dependencies: [], revertOnUpdate: true },
  );

  return (
    <div ref={containerRef} className="">
      <div
        ref={(elem) => boxRef.current.push(elem)}
        className="box box1 h-40 w-32 bg-red-400"
      ></div>
      <div
        ref={(elem) => boxRef.current.push(elem)}
        className="box box1 h-40 w-32 bg-yellow-400"
      ></div>
      <div
        ref={(elem) => boxRef.current.push(elem)}
        className="box box1 h-40 w-32 bg-blue-400"
      ></div>
    </div>
  );
};

export default App;
