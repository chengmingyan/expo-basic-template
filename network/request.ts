import { Platform } from "react-native";
import { BizError, HttpError } from "./apiErrorCodes";

export const getHost = () => {
  return `${process.env.EXPO_PUBLIC_API_URL}/api/v1`;
};
export const getNewTokenHost = () => {
  return `${process.env.EXPO_PUBLIC_API_URL}/api/v2`;
};

export const request = async (api: string, args: RequestInit): Promise<any> => {
  let token = "";
  // "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjo3OTIxMDM5Nzg5MjYwOCwibG9naW5fd2FsbGV0X2FkZHJlc3MiOiIiLCJpc3MiOiJQT1RBVE8iLCJzdWIiOiJ1c2VyLWF1dGgiLCJleHAiOjE3NDI3MDE2NjEsIm5iZiI6MTc0MTgzNzY2MSwiaWF0IjoxNzQxODM3NjYxfQ.r3o-k8XhMJ8TBX4DHSYR3TZRs_XYH9cFwWJXgjrtick";
  // if (UserTokenStore.userToken) {
  //   token = UserTokenStore.userToken;
  // }
  // console.log('token===',token)
  // const lang = LanguageStore.language;
  const lang = "zh-CN";
  if (!args) {
    args = { method: "GET" };
  }
  let headers = args.headers;

  if (!headers) {
    headers = {
      "Content-Type": "application/json",
      ...(token
        ? { Authorization: `supermap ${token.replace(/\"/g, "")}` }
        : {}),
      Language: lang,
      Platform: Platform.OS + process.env.EXPO_PUBLIC_PLATFORM || ".global" 
    };
  } else {
    headers = {
      "Content-Type": "application/json",
      ...(token
        ? { Authorization: `supermap ${token.replace(/\"/g, "")}` }
        : {}),
      Language: lang,
      Platform: Platform.OS + process.env.EXPO_PUBLIC_PLATFORM || ".global" ,
      ...headers,
    };
  }
  console.log('headers==',headers)
  console.log('api==',api)

  return fetch(api, {
    ...args,
    method: args.method || "GET",
    headers,
  })
    .then((res) => {
      if (res.ok) {
        return res.json();
      } else {
        throw new HttpError(res.status, "network error");
      }
    })
    .then(async (value: any) => {
      console.log("value", value);
      if (value.code === 200) {
        if (value.data === false) {
          return false;
        } else if (value.data === 0) {
          return false;
        } else if (value.data === true) {
          return new Date().getMilliseconds();
        }
        return value.data;
      } else if (value.code == 401) {
        // if (UserTokenStore.newTokenInfo && token) {
        //   UserTokenStore.setUserToken("");
        //   try {
        //     const newToken = UserTokenStore.newTokenInfo;
        //     const res: any = await request(`${getHost()}/token/refresh`, {
        //       method: "POST",
        //       body: JSON.stringify({
        //         refresh_token: newToken.refresh_token,
        //       }),
        //     });
        //     console.log("res===", res);
        //     UserTokenStore.setUserToken(res.access_token);
        //     UserTokenStore.setNewTokenInfo(res);
        //     return await request(api, args);
        //   } catch (e) {
        //     console.log("e===", e);
        //   }
        // }
        throw new BizError(value.code, value.data, value.err_msg);
      } else {
        throw new BizError(value.code, value.data, value.err_msg);
      }
    })
    .catch((e) => {
      console.error(api, e, args);
      if (e instanceof TypeError) {
        console.log("type error");
        throw new HttpError(502, "network error");
      }
      if (e instanceof BizError) {
        console.log("biz error");
        throw e;
      }
    });
};
