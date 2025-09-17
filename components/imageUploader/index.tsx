import React, { useState, useEffect, useRef } from "react";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import { Upload, Trash2 } from "lucide-react";

type Toast = {
  variant: "default" | "destructive" | "success" | null | undefined;
  title: string;
  description: string;
};

type Props = {
  changeImage: (file: File) => void;
  form: any;
  toast: (e: Toast) => void;
  fullImageUrl: string | null;
  multiple: boolean;
  setImages?: React.Dispatch<React.SetStateAction<string[]>>;
  images: string[];
  setApiImages?: React.Dispatch<React.SetStateAction<string[]>>;
  apiImages?: string[];
};

const LIMIT = 25;

export function ImageUploader({
  changeImage,
  form,
  toast,
  fullImageUrl,
  multiple = false,
  images,
  setImages,
  apiImages = [],
  setApiImages,
}: Props) {
  const [hover, setHover] = useState(false);
  const [draggedImageIndex, setDraggedImageIndex] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const prevImagesCount = useRef(images.length);

  const onDragStart = (index: number) => {
    setDraggedImageIndex(index);
  };

  const onDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  };

  const onDrop = (index: number) => {
    if (draggedImageIndex !== null && setImages) {
      const updatedImages = [...images];
      const [draggedImage] = updatedImages.splice(draggedImageIndex, 1);
      updatedImages.splice(index, 0, draggedImage);

      setImages(updatedImages);
      if (setApiImages && apiImages) {
        const updatedApiImages = [...apiImages];
        const [draggedApiImage] = updatedApiImages.splice(draggedImageIndex, 1);
        updatedApiImages.splice(index, 0, draggedApiImage);

        setApiImages(updatedApiImages);
        form.setValue("sliderUrls", updatedApiImages);
      }
    }
    setDraggedImageIndex(null);
  };

  const onDeleteImage = (img: string, apiImg: string) => {
    if (setImages && setApiImages) {
      const updatedImages = images.filter((image: string) => image !== img);
      const updatedApiImages = apiImages.filter(
        (apiImage: string) => !apiImg?.includes(apiImage)
      );
      setImages(updatedImages);
      setApiImages(updatedApiImages);
      form.setValue("sliderUrls", updatedApiImages);
    }
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;

    if (multiple && files) {
      const validFiles = Array.from(files).filter(
        (file) =>
          file.type === "image/png" ||
          file.type === "image/jpeg" ||
          file.type === "image/gif"
      );

      if (validFiles.length !== files.length) {
        toast({
          variant: "destructive",
          title: "Invalid file type.",
          description: "Please upload only image files (png, jpeg, gif).",
        });
        return;
      }

      if (images.length + files.length > LIMIT) {
        const remainingSpace = 25 - images.length; 
        images.length ? 
        toast({
          variant: "destructive",
          title: "Image limit exceeded",
          description: `You can add only ${remainingSpace} more image(s).`,
        })
        :
        toast({
          variant: "destructive",
          title: "Image limit exceeded",
          description: `You can add only 25 images.`,
        })
        return; 
      }

      validFiles.forEach((file) => {
        changeImage(file);
        const imageUrl = URL.createObjectURL(file);
        form.setValue("sliderUrls", [...images, imageUrl]);
      });

      form.trigger("sliderUrls");
    } else if (files && files[0]) {
      const file = files[0];
      if (
        file.type === "image/png" ||
        file.type === "image/jpeg" ||
        file.type === "image/gif"
      ) {
        changeImage(file);
        const imageUrl = URL.createObjectURL(file);
        form.setValue("imageUrl", imageUrl);
        form.trigger("imageUrl");
      } else {
        toast({
          variant: "destructive",
          title: "Invalid file type.",
          description: "Please upload an image file (png, jpeg, gif).",
        });
      }
    }
  };

  // Auto-scroll when images are added
  useEffect(() => {
    if (images.length > prevImagesCount.current) {
      scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
    }
    prevImagesCount.current = images.length;
  }, [images]);

  return (
    <div
      ref={scrollRef}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className={`w-full ${
        multiple ? "md:w-full" : "md:w-[250px]"
      } h-[140px] scrollbar cursor-pointer relative flex items-center justify-center rounded-[10px] flex-col border border-solid overflow-auto`}
    >
      <Input
        id="picture"
        type="file"
        title=""
        multiple={multiple}
        accept="image/png, image/jpeg, image/gif"
        onChange={onFileChange}
        className="absolute w-full h-full opacity-0 cursor-pointer z-[99999]"
        onClick={(event: React.MouseEvent<HTMLInputElement>) => {
          (event.target as HTMLInputElement).value = "";
        }}
      />
      {images?.length > 0 ? (
        <div className="flex w-full flex-wrap h-full items-center justify-center max-[767px]:justify-start lg:w-[715px] ">
          {images?.map((image: string, index: number) => (
            <div
              className="relative z-[999999]"
              key={index}
              draggable
              onDragStart={() => onDragStart(index)}
              onDragOver={onDragOver}
              onDrop={() => onDrop(index)}
            >
              <Image
                className="h-[60px] w-[60px] object-scale m-[10px] rounded-[10px]"
                src={image || "/assets/logo.png"}
                alt="fullimage"
                width={60}
                height={60}
              />
              <div
                onClick={() => onDeleteImage(image, apiImages[index] || "")}
                className="z-[999999] absolute w-[25px] h-[25px] rounded-[15px] border border-solid flex items-center justify-center right-[-2px] top-[5px] bg-[#fff]"
              >
                <Trash2 className="h-[15px] w-[15px]" color="#000" />
              </div>
            </div>
          ))}
          {images?.length < 25 && (
            <div className="h-[63px] w-[70px] relative m-[10px] border border-solid rounded-[10px] flex items-center justify-center text-[13px]">
              Add More
              <Input
                id="picture-add-more"
                type="file"
                title=""
                multiple={multiple}
                accept="image/png, image/jpeg, image/gif"
                onChange={onFileChange}
                className="absolute w-full h-full opacity-0 cursor-pointer z-[9999999999]"
                onClick={(event: React.MouseEvent<HTMLInputElement>) => {
                  (event.target as HTMLInputElement).value = "";
                }}
              />
            </div>
          )}
        </div>
      ) : fullImageUrl ? (
        <Image
          className="h-full w-full object-scale"
          src={fullImageUrl}
          alt="fullimage"
          width={400}
          height={400}
        />
      ) : (
        <>
          <Upload />
          <p className="text-[13px] text-center mt-[10px]">
            Drag or Browse {multiple ? 'images' : 'image'} here (max 25)
          </p>
        </>
      )}

      {hover && fullImageUrl && (
        <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-50 flex items-center justify-center flex-col">
          <Upload color="#fff" />
          <p className="text-[13px] text-center mt-[10px] text-[#fff]">
            Drag or Browse {multiple ? 'images' : 'image'} here (max 25)
          </p>
        </div>
      )}
    </div>
  );
}
