import { PostCardProps } from "../components/PostCard";

export const sampleUsers = Array.from({ length: 10 }).map((_, i) => ({
  id: `u-${i + 1}`,
  name: i % 2 ? "Ayo O." : "Seth S.",
  role: i % 3 ? "Mechanic" : "Rider",
  reputation: 500 + i * 100,
  badges: ["Helpful", i % 2 ? "Tuner" : "Reviewer"],
}));

export const vehicleModels = [
  "Yamaha MT-07",
  "Honda CBR600RR",
  "Kawasaki Ninja 400",
  "BMW M3",
  "Tesla Model 3",
  "Mazda MX-5",
  "Ducati Panigale V2",
  "Triumph Street Triple",
];

export const problemCategories = [
  "Engine",
  "Electrical",
  "Suspension",
  "Brakes",
  "Tires",
  "Body",
];

export function makeSamplePosts(count = 20): PostCardProps[] {
  return Array.from({ length: count }).map((_, i) => ({
    id: `p-${i}`,
    author: {
      name: sampleUsers[i % sampleUsers.length].name,
      role: sampleUsers[i % sampleUsers.length].role,
    },
    title:
      i % 2
        ? "Front brake squeak at low speed"
        : "Check engine P0300 after tune",
    body: "Looking for suggestions and potential causes. Added a short clip and details in the comments.",
    mediaUrl:
      "https://api.a0.dev/assets/image?text=Bike%20close-up%20garage&aspect=16:9",
    stats: {
      likes: 10 + i,
      comments: 2 + (i % 5),
      solved: i % 4 === 0,
      rating: (i % 5) + 1,
    },
    kind: (["question", "showcase", "review", "tutorial", "trade"] as const)[
      i % 5
    ],
  }));
}
