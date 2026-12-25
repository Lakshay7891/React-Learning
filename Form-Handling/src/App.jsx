import { useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    // e.preventDefault();
    console.log("Form Submitted By", title);

    setTitle("");
    setDetails("");
  };

  return (
    <div>
      <h1>Form Handling :))</h1>

      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="f"
      >
        <input
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
          type="text"
          placeholder="Enter your name :"
        />
        <input
          value={details}
          onChange={(e) => {
            setDetails(e.target.value);
          }}
          type="number"
          placeholder="Enter your age: :"
        />
        <button>Add Details</button>
      </form>

      <div className="ii">
        <img
          className="i"
          src="https://imgs.search.brave.com/PHwD9IUS6vllBoC_applEh0djKbe4EhEGr5XgOuMOpA/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/bWFnbmlmaWMuY29t/L3ByZW1pdW0tdmVj/dG9yL2FwcGxpY2F0/aW9uLWZvcm0tcGVu/LWNsYWltLWZvcm0t/cGFwZXJ3b3JrLWNv/bmNlcHRzXzEwMjcy/NDktMzQ4LmpwZz9z/ZW10PWFpc19oeWJy/aWQmdz03NDAmcT04/MA"
          alt=""
        />
      </div>
    </div>
  );
};

export default App;
