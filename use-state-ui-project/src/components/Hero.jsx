import React, { useState } from "react";

const Hero = () => {
  const [num, setNum] = useState(0);

  const decreaseNum = () => {
    setNum(num - 1);
  };

  const increaseNum = () => {
    setNum(num + 1);
  };

  const resetCounter = () => {
    setNum(0);
  };

  return (
    <div className="min-h-[80vh] flex justify-center items-center">
      <div className="h-[80%] w-[40%] bg-cyan-900 rounded-3xl">
        <h2 className=" mt-2 uppercase text-3xl border-2 border-white rounded-full bg-amber-800 font-semibold text-center p-4">
          Your Current Count{" "}
        </h2>
        <h2 className="text-2xl font-semibold text-center p-4 text-6xl">
          {num}
        </h2>
        <h3 className=" text-center text-2xl font-semibold text-center p-4 border-2 border-white rounded-full">
          Value : {num}
        </h3>
        <div className="flex items-center justify-between p-10">
          <h3
            onClick={decreaseNum}
            className=" active:scale-95 border-3 cursor-pointer border-white rounded-full p-4 bg-gray-600 font-semibold "
          >
            Decrease
          </h3>
          <h3
            onClick={increaseNum}
            className=" active:scale-95 border-3 cursor-pointer border-white rounded-full p-4 bg-purple-500 font-semibold"
          >
            Increase
          </h3>
        </div>

        <h3
          onClick={resetCounter}
          className=" active:scale-95  border-2 cursor-pointer border-gray-500 p-3 text-center font-bold text-3xl rounded-2xl m-2"
        >
          Reset <span className="text-4xl text-purple-500">Counter</span>
        </h3>
      </div>
    </div>
  );
};

export default Hero;
