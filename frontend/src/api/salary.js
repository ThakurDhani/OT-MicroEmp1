const BASE_URL = "http://54.144.49.196:8081/salary";

export const getSalaryList = async () => {
  const res = await fetch(`${BASE_URL}/list`);
  return res.json();
};
