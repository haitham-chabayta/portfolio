import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Instagram, Linkedin } from "react-feather";
import ImageWithSkeleton from "../components/ImageWithSkeleton";

type ItemProps = {
  id: number;
  title: string;
  description: string;
  image: string;
};

export type DashboardProps = {
  itemsArray: ItemProps[];
};

const Dashboard = ({ itemsArray }: DashboardProps) => {
  const [activeItem, setActiveItem] = useState<ItemProps | null>(null);
  const [showInfo, setShowInfo] = useState<boolean>(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [loaded, setLoaded] = useState(false);

  // The fanned-out tilt only applies from tablet width up; on phones the
  // cards sit straight in a swipeable row.
  const rotationMap = {
    0: "md:rotate-[-8deg] md:mt-12",
    1: "md:rotate-[-4deg] md:mt-2",
    2: "md:rotate-[0deg]",
    3: "md:rotate-[4deg] md:mt-2",
    4: "md:rotate-[8deg] md:mt-12",
  };

  return (
    <section>
      <section className="mb-6 md:mb-10">
        <div className="flex items-start md:justify-center gap-5 md:gap-6 lg:gap-16 2xl:gap-32 mb-3 -mx-4 sm:-mx-6 md:mx-0 px-[19vw] md:px-8 lg:px-18 pt-2 pb-4 md:p-0 overflow-x-auto md:overflow-visible snap-x snap-mandatory eng-no-scrollbar">
          {itemsArray.map((item, indx) => (
            <div
              key={item.id}
              className={
                rotationMap[indx] +
                // Phones: fixed-width swipe cards. Tablet/laptop: cards share the
                // row, capped so the whole page still fits on short laptop screens.
                " shrink-0 snap-center w-[62vw] max-w-[280px] md:w-auto md:shrink md:grow md:basis-0 md:max-w-[max(110px,calc((100dvh-520px)*0.5625))]"
              }
            >
            <Link
              onMouseEnter={() => {
                if (timeoutRef.current) {
                  clearTimeout(timeoutRef.current);
                  timeoutRef.current = null;
                }
                setActiveItem(item);
                setShowInfo(true);
              }}
              onMouseLeave={() => {
                setShowInfo(false);
                timeoutRef.current = setTimeout(() => {
                  setActiveItem(null);
                }, 300);
              }}
              to={`/project/${item.id}`}
              className={
                "relative block shadow-[0px_8px_5px_0px_rgba(0,0,0,0.75)] aspect-[9/16] hover:scale-[1.1] hover:contrast-[1.15] hover:saturate-[1.15]  transition-all duration-300" +
                (activeItem && activeItem.id !== item.id && showInfo
                  ? " grayscale-100"
                  : "")
              }
            >
              <ImageWithSkeleton src={item.image} alt={item.title} />
            </Link>
            {/* Phones have no hover, so the title sits under each card */}
            <h3 className="md:hidden mt-4 text-center text-lg leading-snug text-white text-shadow-[0px_1px_5px_rgb(0,0,0)]">
              {item.title}
            </h3>
            <p className="md:hidden mt-1 text-center text-sm font-light text-white/80 text-shadow-[0px_1px_5px_rgb(0,0,0)]">
              {item.description}
            </p>
            </div>
          ))}
        </div>
        <div
          className={
            "hidden md:flex justify-center relative overflow-x-clip transation-all duration-300 " +
            (showInfo ? "opacity-100" : "opacity-0")
          }
        >
          <div className="absolute w-[calc(100%+80px)] h-[calc(100%+30px)] top-[-15px] left-[-40px]"></div>
          <div className="flex flex-col items-center transition-all duration-300 z-[2]">
            <div className="flex items-end mb-6">
              <div className="flex flex-col items-center rotate-[-46deg]">
                <div className="w-[60px] h-1 bg-primary rounded-[2px] shadow-[0px_0px_5px_1px_rgba(0,0,0,0.75)] mb-3"></div>
                <div className="w-[25px] h-1 bg-primary rounded-[2px] shadow-[0px_0px_5px_1px_rgba(0,0,0,0.75)]"></div>
              </div>
              <h3 className="text-center mb-0 mx-5 text-[26px] text-white relative top-[15px] text-shadow-[0px_1px_5px_rgb(0,0,0)]">
                {activeItem?.title ?? "N/A"}
              </h3>
              <div className="flex flex-col items-center rotate-[46deg]">
                <div className="w-[60px] h-1 bg-primary rounded-[2px] shadow-[0px_0px_5px_1px_rgba(0,0,0,0.75)] mb-3"></div>
                <div className="w-[25px] h-1 bg-primary rounded-[2px] shadow-[0px_0px_5px_1px_rgba(0,0,0,0.75)]"></div>
              </div>
            </div>
            <p className="text-center font-light text-[20px] text-white mb-0 text-shadow-[0px_1px_5px_rgb(0,0,0)]">
              {activeItem?.description ?? "N/A"}
            </p>
          </div>
        </div>
      </section>
      <section>
        <div className="flex justify-center items-center">
          <div className="flex items-center justify-end w-[80px] h-8 bg-[linear-gradient(to_right,rgba(var(--primary-rgb),0)_0%,rgba(var(--primary-rgb),0.5)_20%,rgba(var(--primary-rgb),1)_70%,rgba(var(--primary-rgb),1)_100%)]">
            <a
              href="https://www.instagram.com/ahmad.ch97?igsh=MW96ajQzcHM5OXdkYQ=="
              target="blank"
              className="hover:scale-[1.1] transition-all duration-300"
            >
              <Instagram className="text-black me-5" />
            </a>
          </div>
          <div className="w-28 h-28 rounded-full border-3 -mx-1 z-[2] border-gray-500 flex">
            <img
              className="w-full h-full rounded-full object-cover object-center"
              src="/assets/images/personal/PROFILE-PIC-2.png"
            />
          </div>
          <div className="flex items-center justify-start w-[80px] h-8 bg-[linear-gradient(to_left,rgba(var(--primary-rgb),0)_0%,rgba(var(--primary-rgb),0.5)_20%,rgba(var(--primary-rgb),1)_70%,rgba(var(--primary-rgb),1)_100%)]">
            <a
              href="https://www.linkedin.com/in/ahmad-chabayta-53a041111?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
              target="blank"
              className="hover:scale-[1.1] transition-all duration-300"
            >
              <Linkedin className="text-black ms-5" />
            </a>
          </div>
        </div>
        <h5 className="text-center text-white text-[20px] mt-2">
          Ahmad Chabayta
        </h5>
        <p className="text-center text-white text-[18px]">
          Designer - Engineer
        </p>
      </section>
    </section>
  );
};

export default Dashboard;
