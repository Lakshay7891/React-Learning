import React from "react";

const Counter = () => {
  return (
    <div>
      <div className="bg-blue-900 flex justify-between items-center p-5">
        <div className="flex gap-4 items-center">
          <img
            className="h-10 w-10 object-cover rounded-full border-1"
            src="https://imgs.search.brave.com/cYEZ_N-9GUqLfAhoFSo3ex0zT1G1AaDQ46w_GNcKRh0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly91cGxv/YWRzLnR1cmJvbG9n/by5jb20vdXBsb2Fk/cy9kZXNpZ24vcHJl/dmlld19pbWFnZS82/ODQ2MTgzMC9wcmV2/aWV3X2ltYWdlMjAy/NDExMzAtMS1pMWZi/cW8ucG5n"
            alt="Code Logo"
          />
          <h3 className="text-xl font-bold">
            Counter{" "}
            <span className="text-2xl text-purple-500 font-bold">Studio</span>
          </h3>
        </div>

        <div className="flex gap-4 border-2 items-center border-white p-3 rounded-full">
          <img
            className="h-10 w-10 object-cover rounded-full border-1 border-blue-300"
            src="https://imgs.search.brave.com/ad9ZpO5MMgNDIcPHUkNiXjQc-PQwW_aT7C5Nzf8vXLM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9sb2dv/cy13b3JsZC5uZXQv/d3AtY29udGVudC91/cGxvYWRzLzIwMjMv/MDgvUmVhY3QtTG9n/by01MDB4MjgxLnBu/Zw"
            alt="React Logo"
          />
          <button className="font-bold">Build With React</button>
        </div>
      </div>
    </div>
  );
};

export default Counter;
