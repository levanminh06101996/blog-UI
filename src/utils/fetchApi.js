import httpRequest from "./httpRequest";

const fetchUserInfor = async () => {
  try {
    const user = httpRequest.get();
    console.log("thong tin user", user);
    return user;
  } catch (error) {
    console.log(error);
  }
};

fetchUserInfor();
