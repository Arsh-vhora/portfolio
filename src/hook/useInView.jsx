import { useEffect, useRef, useState } from "react";

 export default function useInView(options){
    const tabsContainerRef = useRef(null);
    const [isInView, setIsInView] = useState(false);
    
    useEffect(()=>{
      const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      options
    );

    if(tabsContainerRef.current) observer.observe(tabsContainerRef.current);
    return ()=>observer.disconnect();
    }, [options])

    return [tabsContainerRef, isInView];
  }
