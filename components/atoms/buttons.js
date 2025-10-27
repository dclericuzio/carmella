export function ShowMoreButton({text}) {
    return (        
        <button className="text-[0.35rem] md:text-[0.2rem] bg-[#F5F5F5] px-[0.5rem] md:px-[0.2rem] py-[0.2rem] md:py-[0.1rem] z-[10]">
            {text}
        </button>
    );
}

export function GetInTouchButton({text}) {
    return (        
        <button className="text-[0.35rem] md:text-[0.2rem] bg-[#FFFFFF] px-[0.3rem] py-[0.2rem] md:py-[0.15rem] z-[10]">
            {text}
        </button>
    );
}