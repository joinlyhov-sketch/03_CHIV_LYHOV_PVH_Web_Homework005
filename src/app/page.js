import { MainComponent } from "./components/MainComponent";
import { NavbarComponent } from "./components/NavbarComponent";
import { SidebarComponent } from "./components/SidebarComponent";

export default function Home() {
  return (
    <>
      <div className="font-sans bg-black">
        <NavbarComponent />
        <div className="w-full flex">
          <SidebarComponent />
          <MainComponent />
        </div>
      </div>
    </>
  );
}
