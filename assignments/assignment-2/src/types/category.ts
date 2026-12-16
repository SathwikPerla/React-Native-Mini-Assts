// Database ids are numbers; the app stores them as strings because route params are strings.
export type Category = {
  id: string;
  name: string;
  image: string;
};
