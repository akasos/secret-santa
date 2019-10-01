import { GROUP_CREATE} from "./types";

export const groupCreate = (formValues) => {
  return {
      type: GROUP_CREATE,
      payload: formValues
  }
};