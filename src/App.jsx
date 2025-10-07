import React, { useEffect, useState } from "react";
import { URL } from "./Components/Url";
import Answers from "./Components/Answers";

const App = () => {
  const [query, setQuery] = useState("");

  const [result, setResult] = useState([]);

  const [recentHistory, setRecentHistory] = useState(
    JSON.parse(localStorage.getItem("history"))
  );

  const [selectedHistory, setSelectedHistory] = useState("");

  //const scrollToAns = useRef();

  const [isLoader, setIsLoader] = useState(false);

  const payloadData = query ? query : selectedHistory;
  const payload = {
    contents: [
      {
        parts: [{ text: payloadData }],
      },
    ],
  };

  const askQuestion = async () => {
    if (!query && !selectedHistory) {
      return false;
    }

    if (query) {
      if (localStorage.getItem("history")) {
        let history = JSON.parse(localStorage.getItem("history"));
        history = [query, ...history];
        localStorage.setItem("history", JSON.stringify(history));
        setRecentHistory(history);
      } else {
        localStorage.setItem("history", JSON.stringify([query]));
        setRecentHistory([query]);
      }
    }
    setIsLoader(true);
    const response = await fetch(URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
    const responseData = await response.json();
    //console.log(responseData.candidates[0].content.parts[0].text)
    //setResult(responseData.candidates[0].content.parts[0].text)
    const dataString = responseData.candidates[0].content.parts[0].text;
    const dataArray = dataString.split("* ");
    const data = dataArray.map((item) => item.trim());
    //setResult(data);
    setResult([
      ...result,
      { type: "q", text: query ? query : selectedHistory },
      { type: "a", text: data },
    ]);
    setQuery("");

    setIsLoader(false);
  };

  const clearHistory = () => {
    localStorage.clear();
    setRecentHistory([]);
  };

  const isEnter = (event) => {
    if (event.key == "Enter") {
      askQuestion();
    }
  };

  useEffect(() => {
    askQuestion();
  }, [selectedHistory]);
  return (
    <div className=" grid grid-cols-5  h-screen text-center">
      <div className="col-span-1 bg-zinc-800 pt-3 rounded-lg shadow-lg flex flex-col">
        <h1 className=" text-2xl text-white font-semibold mb-4 flex justify-between items-center px-4">
          <span>Recent Search</span>
          <button
            onClick={clearHistory}
            className=" cursor-pointer bg-white rounded-lg p-1"
          >
            <svg
              className="pt-[1px]"
              xmlns="http://www.w3.org/2000/svg"
              height="20px"
              viewBox="0 -960 960 960"
              width="20px"
              fill="#1f1f1f"
            >
              <path d="M312-144q-29.7 0-50.85-21.15Q240-186.3 240-216v-480h-48v-72h192v-48h192v48h192v72h-48v479.57Q720-186 698.85-165T648-144H312Zm336-552H312v480h336v-480ZM384-288h72v-336h-72v336Zm120 0h72v-336h-72v336ZM312-696v480-480Z" />
            </svg>
          </button>
        </h1>
        <ul className=" text-left overflow-auto text-sm flex-grow p-4">
          {recentHistory &&
            recentHistory.map((item, index) => (
              <li
                key={index}
                onClick={() => setSelectedHistory(item)}
                className="p-2 pl-4 text-zinc-300 cursor-pointer rounded-md mb-2
              hover:bg-zinc-700 hover:text-white transition-colors duration-200 truncate"
              >
                {item}
              </li>
            ))}
        </ul>
      </div>
      <div className="col-span-4 flex flex-col h-full">
      <h1 className="text-5xl font-bold text-white mb-8 pt-4">This is Shubham's AI</h1>
        <div className="text-justify h-[calc(100vh-200px)] overflow-y-auto p-4 flex flex-col items-center justify-start gap-4">
          {isLoader ? (
            <h1 className="text-white text-3xl mt-8 animate-pulse">Thinking...</h1>
          ) : null}
            <ul>
              {result.map((item, index) => (
                <div
                  key={index + Math.random()}
                  className={
                    item.type === "q"
                      ? "flex justify-end items-end w-full"
                      : "flex justify-start items-start w-full"
                  }
                >
                  {item.type === "q" ? (
                    <li
                      key={index + Math.random()}
                      className="text-right pr-4 pl-6 py-2 bg-zinc-700 rounded-2xl w-fit max-w-[70%] text-white shadow-md"
                    >
                      <Answers index={index} totalResult={1} item={item.text} />
                    </li>
                  ) : (
                    <li
                      key={index + Math.random()}
                      className="text-left pl-4 pr-6 py-2 bg-zinc-800 rounded-2xl w-fit max-w-[70%] text-white shadow-md"
                    >
                      {item.text.map((ansItem, ansIndex) => (
                        <Answers
                          key={ansIndex}
                          index={ansIndex}
                          totalResult={item.length}
                          item={ansItem}
                        />
                      ))}
                    </li>
                  )}
                </div>
              ))}
            </ul>
        </div>
        <div className="fixed bottom-0 left-0 right-0 flex items-center justify-center p-4 bg-zinc-900 border-t border-zinc-700">
          <div
            className="flex items-center bg-zinc-800
              w-full max-w-2xl h-16 p-2 rounded-full border-2 border-zinc-600 shadow-xl"
          >
            <input
              type="text"
              placeholder="Ask me anything..."
              className="text-white p-2 px-4 rounded-l-full outline-none w-full h-full bg-zinc-800 text-lg"
              value={query}
              onKeyDown={isEnter}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button
              type="submit"
              onClick={askQuestion}
              className="text-white p-2 px-6 rounded-r-full cursor-pointer bg-blue-600 hover:bg-blue-700 transition-colors duration-200 h-full flex items-center justify-center"
            >
              Ask
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
