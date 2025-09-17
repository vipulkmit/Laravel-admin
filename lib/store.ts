import { create } from "zustand";
export type Status = "TODO" | "IN_PROGRESS" | "DONE";

// User data
export type UserData = {
  id: string;
  username: string;
  email: string;
  password: string;
  phone_number: string;
  role: string;
};

// User State
export type AppState = {
  users: UserData[];
  addUser: (arg1: UserData) => void;
  removeUser: (arg1: string) => void;
  updateUser: (arg1: string, arg2: UserData) => void;
  getUsers: (arg1: any) => void;
};

// Category State
export type CategoryState = {
  categories: any;
  addCategory: (arg1: UserData) => void;
  removeCategory: (arg1: string) => void;
  updateCategory: (arg1: string, arg2: UserData) => void;
  getCategory: (arg1: any) => void;
};

// Type State
export type TypeState = {
  types: any;
  addType: (arg1: UserData) => void;
  removeType: (arg1: string) => void;
  updateType: (arg1: string, arg2: UserData) => void;
  getType: (arg1: any) => void;
};

// Comment State
export type CommentState = {
  comments: any;
  removeComment: (arg1: string) => void;
  updateComment: (arg1: string, arg2: UserData) => void;
  getComment: (arg1: any) => void;
};

// Comment State
export type RouteManagerState = {
  routeManages: any[]; 
  removeRouteManage: (userId: string) => void;
  updateRouteManage: (userId: string, updatedRecord: any) => void;
  getRouteManage: (data: any) => void; 
};
// Single Manager State
export type SingleManagerState = {
  singleManages: any[]; 
  removeSingleManager: (userId: string) => void;
  updateSingleManager: (userId: string, updatedRecord: any) => void;
  getSingleManager: (data: any) => void; 
};

export type FeedbackState = {
  feedbacks: any;
  getFeedback: (arg1: any) => void;
};

export type ReportState = {
  reports: any;
  getReports: (data: any) => void;
};

// WayPoint State
export type WayPointState = {
  waypoints: any;
  removeWaypoints: (arg1: string) => void;
  getWaypoints: (arg1: any) => void;
};

// Airline State
export type AirlinesState = {
  airlines: any;
  addAirline: (arg1: UserData) => void;
  removeAirline: (arg1: string) => void;
  updateAirline: (arg1: string, arg2: UserData) => void;
  getAirline: (arg1: any) => void;
};

// For user crud
export const useUserStore = create<AppState>((set) => ({
  users: [],
  getUsers: (data: any) =>
    set((state) => ({
      users: [...data],
    })),
  addUser: (userData: UserData) =>
    set((state) => ({
      users: [...state.users, { ...userData }],
    })),
  removeUser: (userId: string) => {
    set((state) => ({
      users: state.users.filter((item) => item.id !== userId),
    }));
  },
  updateUser: (userId: string, updatedRecord: UserData) => {
    set((state) => ({
      users: state.users.map((item) =>
        item.id === userId ? { ...updatedRecord } : item,
      ),
    }));
  },
}));

// For category crud
export const useCategoryStore = create<CategoryState>((set) => ({
  categories: {},
  getCategory: (data: any) =>
  {
    return (
      set((state) => ({
        categories: {...data},
      }))
    )
  },
  addCategory: (userData: UserData) =>
    set((state) => ({
      categories: [...state.categories, { ...userData }],
    })),
  removeCategory: (userId: string) => {
    set((state) => ({
      categories: state.categories.filter((item: any) => item.id !== userId),
    }));
  },
  updateCategory: (userId: string, updatedRecord: UserData) => {
    set((state) => ({
      categories: state.categories.map((item: any) =>
        item.id === userId ? { ...updatedRecord } : item,
      ),
    }));
  },
}));

// For Airline crud
export const useAirlineStore = create<AirlinesState>((set) => ({
  airlines: {},
  getAirline: (data: any) =>
  {
    return (
      set((state) => ({
        airlines: {...data},
      }))
    )
  },
  addAirline: (userData: UserData) =>
    set((state) => ({
      airlines: [...state.airlines, { ...userData }],
    })),
  removeAirline: (userId: string) => {
    set((state) => ({
      airlines: state.airlines.filter((item: any) => item.id !== userId),
    }));
  },
  updateAirline: (userId: string, updatedRecord: UserData) => {
    set((state) => ({
      airlines: state.airlines.map((item: any) =>
        item.id === userId ? { ...updatedRecord } : item,
      ),
    }));
  },
}));

// For type crud
export const useTypeStore = create<TypeState>((set) => ({
  types: {},
  getType: (data: any) =>
    {
      return (
    set((state) => ({
      types: {...data},
    }))
  )
  },
  addType: (userData: UserData) =>
    set((state) => ({
      types: [...state.types, { ...userData }],
    })),
  removeType: (userId: string) => {
    set((state) => ({
      types: state.types.filter((item: any) => item.id !== userId),
    }));
  },
  updateType: (userId: string, updatedRecord: UserData) => {
    set((state) => ({
      types: state.types.map((item: any) =>
        item.id === userId ? { ...updatedRecord } : item,
      ),
    }));
  },
}));

// For Comment crud
export const useCommentStore = create<CommentState>((set) => ({
  comments: {},
  getComment: (data: any) => {
    return set((state) => ({
      comments: { ...data },
    }));
  },
  removeComment: (userId: string) => {
    set((state) => ({
      comments: state.comments.filter((item: any) => item.id !== userId),
    }));
  },
  updateComment: (userId: string, updatedRecord: UserData) => {
    set((state) => ({
      comments: state.comments.map((item: any) =>
        item.id === userId ? { ...updatedRecord } : item,
      ),
    }));
  },
}));

// For Feedback crud
export const useFeedbackStore = create<FeedbackState>((set) => ({
  feedbacks: {},
  getFeedback: (data: any) =>
    {
      return (
    set((state) => ({
      feedbacks: {...data},
    }))
  )
  },
}));

// For Feedback crud
export const useReportStore = create<ReportState>((set) => ({
  reports: {},
  getReports: (data: any) =>
    {
      return (
    set((state) => ({
      reports: {...data},
    }))
  )
  },
}));

// For WayPoint crud
export const useWayPointStore = create<WayPointState>((set) => ({
  waypoints: {},
  getWaypoints: (data: any) => {
    return set((state) => ({
      waypoints: { ...data },
    }));
  },
  removeWaypoints: (waypointId: string) => {
    set((state) => ({
      waypoints: state.waypoints.filter((item: any) => item.id !== waypointId),
    }));
  },
}));

// ======= For Route CRUD ========= //

// User data
export type RouteData = {
  id: string;
  name: string;
  updatedAt: string;
  createdAt: string;
  routeData: any;
};

// Route State
export type RouteState = {
  routes: RouteData[];
  totalRecords: number;
  limit: number;
  page: number;
  getRoutes: (data: any) => void;
  removeRoute: (routeId: string) => void;
  handleNextPage: () => void;
  handlePrevPage: () => void;
  handleLimitPage: (limit: number) => void;
  handleSetPage: (page: number) => void;
};

// For Route CRUD
export const useRouteStore = create<RouteState>((set) => ({
  routes: [],
  totalRecords: 0,
  limit: 100,
  page: 1,
  getRoutes: (data: any) =>
    set((state) => ({
      routes: data, 
    })),
  removeRoute: (routeId: string) => {
    set((state) => ({
      routes: state.routes.filter((item: any) => item.id !== routeId),
    }));
  },
  handleNextPage: () => {
    set((state) => ({
      page: state.page + 1,
    }));
  },
  handlePrevPage: () => {
    set((state) => ({
      page: state.page - 1,
    }));
  },
  handleLimitPage: (limit: number) => {
    set((state) => ({
      limit: limit,
    }));
  },
  handleSetPage: (page: number) => {
    set((state) => ({
      page: page,
    }));
  },
}));

// For Comment crud
export const useRouteManagerStore = create<RouteManagerState>((set) => ({
  routeManages: [], 
  removeRouteManage: (userId: string) => {
    set((state) => ({
      routeManages: state.routeManages.filter((item: any) => item.id !== userId), 
    }));
  },
  getRouteManage: (data: any) => {
    set((state) => ({
      routeManages: data, 
    }));
  },
  updateRouteManage: (userId: string, updatedRecord: any) => {
    set((state) => ({
      routeManages: state.routeManages.map((item: any) =>
        item.id === userId ? { ...updatedRecord } : item 
      ),
    }));
  },
}));

// For Manager crud
export const useSingleManagerStore = create<SingleManagerState>((set) => ({
  singleManages: [], 
  removeSingleManager: (userId: string) => {
    set((state) => ({
      singleManages: state.singleManages.filter((item: any) => item.id !== userId), 
    }));
  },
  getSingleManager: (data: any) => {
    set((state) => ({
      singleManages: data, 
    }));
  },
  updateSingleManager: (userId: string, updatedRecord: any) => {
    set((state) => ({
      singleManages: state.singleManages.map((item: any) =>
        item.id === userId ? { ...updatedRecord } : item 
      ),
    }));
  },
}));
