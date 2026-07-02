import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const Animated = ({ children }) => {
  console.log("hello baby",children.props);
  const containerRef = useRef();
  useGSAP(
    () => {
      gsap.to(containerRef.current, {
        x: 900,
        duration: 1,
      });
    },
    { scope: containerRef.current, dependencies: [], revertOnUpdate: true },
  );

  return <div ref={containerRef}>{children}</div>;
};

export default Animated;
