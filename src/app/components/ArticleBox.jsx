import { items } from "../../../items";
import SaveComponent from "./SaveComponent";
import ViewButtonComponent from "./ViewButtonComponent";

const ArticleBox = ({
  imgUrl,
  productName,
  price,
  desc,
  isSave,
  index,
  toggleSave,
}) => {
  return (
    <>
      <div className="w-full flex justify-between items-center pr-2 py-1 mt-3 bg-zinc-950 outline-1 outline-zinc-800 rounded-xl">
        <div className="flex gap-1.5 items-center">
          <img
            src={imgUrl}
            className="h-11.25 w-16.25 cursor-pointer rounded-xl"
            alt=""
          />
          <div>
            <div className="flex gap-2 items-center">
              <div className="text-[0.7rem] font-semibold">
                {productName}
                <b className="ml-1.5 font-light text-[0.6rem]">{price}</b>
              </div>
              <div>
                <SaveComponent
                  isSave={isSave}
                  onClick={() => toggleSave(index)}
                />
              </div>
            </div>
            <div className="text-[0.6rem] text-gray-400">{desc}</div>
          </div>
        </div>
        <ViewButtonComponent
          productName={productName}
          key={index}
          price={price}
          desc={desc}
          id={index}
        />
      </div>
    </>
  );
};

export default ArticleBox;
