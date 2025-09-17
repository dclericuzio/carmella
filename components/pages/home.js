import HomeBanner from '@/components/organisms/home/home-banner';
import HomePlayground from '@/components/organisms/home/home-playground';
import HomeAbout from '@/components/organisms/home/home-about';
import Seperator from '@/components/atoms/seperator';

export default function Home() {
    return (
        <>
            <HomeBanner/>
            <Seperator/>
            <HomePlayground/>
            <Seperator/>
            <HomeAbout/>
        </>
    );
}