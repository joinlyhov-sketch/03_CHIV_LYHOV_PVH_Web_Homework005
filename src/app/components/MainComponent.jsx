import { items } from "../../../items";
import ItemsListComponent from "./ItemsListComponent";

export const MainComponent = () => {
  return (
    <>
      <div className="w-247.5">
        <div className="text-white w-full mt-3 ml-4">
          <ItemsListComponent items={items} />
        </div>
      </div>
    </>
  );
};
