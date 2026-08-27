import { useState, useEffect } from "react";

function useCatImage(trigger) {
  const [image, setImage] = useState(null);
  const [isImageLoading, setIsImageLoading] = useState(true);

  useEffect(() => {
    const fetchImage = async () => {
      setIsImageLoading(true);
      const response = await fetch("https://api.thecatapi.com/v1/images/search");
      const data = await response.json();
      setImage(data[0].url);
      setIsImageLoading(false);
    };
    fetchImage();
  }, [trigger]);

  return { image, isImageLoading };
}

export default useCatImage;