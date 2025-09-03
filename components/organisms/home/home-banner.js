export default function Hero() {
    return (
        <div className="h-screen dante-container flex flex-col mt-[0.8rem] md:mt-[0.85rem] bg-red-50 px-[0.15rem] md:px-[0.35rem]">
            <div className="flex flex-1 justify-center items-center">
                <div className="w-1/2 flex justify-center">Left</div>
                <div className="w-1/2 flex justify-center">Right</div>
            </div>
        </div>
    );
}