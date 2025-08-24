import { ImageContaienr } from "./components/ImageContainer";
import { ImageData } from "./lib/images";

function App() {
  return (
    <div className="flex flex-col gap-10 items-center justify-center w-screen h-screen">
      {ImageData.map((img) => (
        <ImageContaienr key={img.id}>
           <img src={`${img.url}.png`} alt="" />  
        </ImageContaienr>
        
      ))}
    </div>
  );
}

export default App;
