import axios from "axios";
import { toast } from "@/components/ui/use-toast";

export const apiInstance = axios.create({
  baseURL: process.env.NEXT_API_URL,
});

export const routeManagerApiInstance = axios.create({
  baseURL: process.env.NEXT_API_URL,
});
// Add a request interceptor
apiInstance.interceptors.request.use(
  function (config) {
    // Do something before request is sent
      const accessToken = localStorage.getItem("accessToken");
      if (accessToken) {
        const parsedToken = JSON.parse(accessToken);
        config.headers["Authorization"] = `Bearer ${parsedToken}`;
      }
    return config;
  },
  function (error) {
    // Do something with request error
    console.log("request err", error);
    return Promise.reject(error);
  },
);

// Add a response interceptor
apiInstance.interceptors.response.use(
  function (response) {
    // Any status code that lie within the range of 2xx cause this function to trigger
    // Do something with response data
    return response;
  },
  function (error) {
    // Any status codes that falls outside the range of 2xx cause this function to trigger
    // Do something with response error
    console.log("error comes here", error)
    if(error.response.status === 401){
      // localStorage.clear();
      // window.location.href = "/"
    } else if(error.response.status === 424){
      // localStorage.clear();
      // window.location.href = "/"
      toast({
        variant: "destructive",
        title: "Error",
        description: "Category is already being used.",
    });
    } else if(error.response.status === 409){
      // localStorage.clear();
      // window.location.href = "/"
      toast({
        variant: "destructive",
        title: "Error",
        description: "This Type Is Associated With Way-Point.",
    });
    }
    return Promise.reject(error);
  },
);

// Get Request
export const getData = async (endpoint: string) => {
  try {
    const result = await apiInstance.get(endpoint);
    return result;
  } catch (error) {
    console.log("error", error);
    throw new Error();
  }
};

// Post Request
export const postData = async (endpoint: string, data: any) => {
  try {
    const result = await apiInstance.post(endpoint, data);
    return result;
  } catch (error: any) {
    // Check if it's an Axios error and log the error properties
    if (error.isAxiosError) {
      console.error("Axios Error:", {
        message: error.message,
        name: error.name,
        stack: error.stack,
        status: error.response?.status, // If response is available
        data: error.response?.data, // The response data
        config: error.config // Request config for further debugging
      });
    } else {
      console.error("Non-Axios Error:", error);
    }
    // Optionally rethrow the error if you want to handle it elsewhere
    throw error; // or throw new Error('Request failed');
  }
};

// Patch Request
export const patchData = async (endpoint: string, data: any) => {
  try {
    const result = await apiInstance.patch(endpoint, data);
    return result;
  } catch (error) {
    throw new Error();
  }
};

// Delete request
export const deleteData = async (endpoint: string) => {
  try {
    const result = await apiInstance.delete(endpoint);
    return result;
  } catch (error) {
    throw new Error();
  }
}
export const deleteUser = async (endpoint: string, payload: any, token: string) => {
  try {
    const result = await apiInstance.delete(endpoint, {
      data: payload,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return result;
  } catch (error) {
    throw error; // Propagate the error for handling in the component
  }
};

routeManagerApiInstance.interceptors.request.use(
  function (config) {
    const routeManagerToken = localStorage.getItem("accessTokenRoute");
    if (routeManagerToken) {
      const parsedToken = JSON.parse(routeManagerToken);
      config.headers["Authorization"] = `Bearer ${parsedToken}`;
    }
    return config;
  },
  function (error) {
    console.error("Route Manager Request Error:", error);
    return Promise.reject(error);
  }
);

routeManagerApiInstance.interceptors.response.use(
  function (response) {
    return response;
  },
  function (error) {
    if (error.response && error.response.status === 401) {
      console.error("Route Manager Unauthorized - clearing route manager token.");
      localStorage.removeItem("accessTokenRoute");
      window.location.href = "/routemanager";
      toast({
        variant: "destructive",
        title: "You are not authorized",
        description: "Please Login again.",
      });
    }
    return Promise.reject(error);
  }
);

// Route Manager Get Request
export const getRouteManagerData = async (endpoint: string) => {
  try {
    const result = await routeManagerApiInstance.get(endpoint);
    return result.data; // Return only the data part of the response
  } catch (error: any) {
    console.log({error}); // Log the complete error object
    console.error("GET Request Error (Route Manager):", error);

    // Return a structured error object
    return {
      success: false,
      message: "An error occurred while fetching data from Route Manager.",
      error: error?.response || error
    };
  }
};

// Route Manager Post Request
export const postRouteManagerData = async (endpoint: string, data: any) => {
  try {
    const result = await routeManagerApiInstance.post(endpoint, data);
    return result.data; // Return only the data part of the response
  } catch (error) {
    console.error("POST Request Error (Route Manager):", error);
    throw error;
  }
};

// Patch Request
export const patchRouteManagerData = async (endpoint: string, data: any) => {
  try {
    const result = await routeManagerApiInstance.patch(endpoint, data);
    return result.data;
  } catch (error) {
    console.error("POST Request Error (Route Manager):", error);
    throw error;
  }
};

// Deletes Request
export const deleteRouteManagerData = async (endpoint: string) => {
  try {
    const result = await routeManagerApiInstance.delete(endpoint);
    return result;
  } catch (error) {
    console.error("POST Request Error (Route Manager):", error);
    throw error;
  }
};
