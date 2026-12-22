import React from "react";
import { Bookmark } from "lucide-react";

const Card = (props) => {
  return (
    <div className="h-90 w-80 bg-white text-black card flex flex-col justify-between rounded-xl">
      <div className="top flex items-center justify-between ">
        <img
          className="h-15 w-15 rounded-full object-cover  border-2 border-amber-50"
          src={props.img}
          alt="Amazon Logo"
        />
        <button className=" text-xl font-semibold flex items-center gap-1 text-gray-600">
          Save <Bookmark />{" "}
        </button>
      </div>

      <div className="bottom">
        <h3 className="font-bold text-xl ">
          {props.companyName}{" "}
          <span className="text-gray-400 text-lg">{props.jobPostedDate}</span>
        </h3>
        <h2 className="font-bold text-xl">{props.position}</h2>
        <div className="flex gap-2">
          <button className="p bg-gray-600 text-white">{props.tag1}</button>
          <button className="p bg-gray-600 text-white">{props.tag2}</button>
        </div>
      </div>

      <div className="bottom flex justify-between border-gray-500 border-t-2">
        <div>
          <h3 className="font-bold text-xl">{props.price}</h3>
          <p className="text-gray-400">{props.city}</p>
        </div>

        <button className="bg-blue-700 text-white p rounded-xl">
          Apply Now
        </button>
      </div>
    </div>
  );
};

export default Card;
