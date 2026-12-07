import type { Story } from "../../types";
import { dayStories } from "./day";
import { midnightStories } from "./midnight";
import { eveningStories, morningStories, nightStories } from "./parts";

/** Every story the rotation can hand out. */
export const stories: Story[] = [...morningStories, ...dayStories, ...eveningStories, ...nightStories, ...midnightStories];

export const storyById = new Map(stories.map((s) => [s.id, s]));
