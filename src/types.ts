export interface Participant {
  id: string;
  name: string;
  email: string;
}

/** `giverId` buys a gift for `receiverId`. */
export interface Assignment {
  giverId: string;
  receiverId: string;
}

export interface Group {
  id: string;
  name: string;
  participants: Participant[];
  /** Present once the names have been drawn. */
  assignments?: Assignment[];
}
