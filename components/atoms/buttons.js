export function ShowMoreButton({text}) {
    return (        
        <button className="text-[1.1rem] sm:text-[0.6rem] md:text-[0.2rem] bg-[#F5F5F5] px-[1rem] sm:px-[0.7rem] md:px-[0.2rem] py-[0.7rem] sm:py-[0.3rem] md:py-[0.1rem] z-[10]">
            {text}
        </button>
    );
}

export function GetInTouchButton({text}) {
    return (        
        <button className="text-[1.2rem] sm:text-[0.4rem] md:text-[0.2rem] bg-[#FFFFFF] px-[0.3rem] py-[1rem] sm:py-[0.3rem] md:py-[0.15rem] z-[10]">
            {text}
        </button>
    );
}