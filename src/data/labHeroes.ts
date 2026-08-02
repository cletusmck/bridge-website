/** Shared imagery for Version 11 (and lab experiments). */

export const labRealPhotos = {
  hotelDoor: {
    src: "/images/lab-photos/home2-hotel.png",
    alt: "Select-service hotel exterior at dusk",
  },
  retailDoor: {
    src: "/images/lab-photos/walmart-aisle.png",
    alt: "Busy mass-retail store aisle with consumer products on display",
  },
  documentary: {
    src: "/images/lab-photos/dogsauce-dakota.png",
    alt: "Dakota Sheets, founder of Dog Sauce, with product and Walmart Open Call pass",
  },
} as const;

export const defaultLabPathDoors = [
  labRealPhotos.hotelDoor,
  labRealPhotos.retailDoor,
] as const;
