import axiosClient from "./axiosClient";
import type { Registration } from "../types/registration";

export interface RegistrationRequest {
  studentId: number;
  courseId: number;
}

export const registerCourse = (
  data: RegistrationRequest
) => {
  return axiosClient.post<Registration>(
    "/api/registrations",
    data
  );
};

export const getMyRegistrations = () => {
  return axiosClient.get<Registration[]>(
    "/api/registrations/my"
  );
};

export const cancelRegistration = (
  id: number
) => {
  return axiosClient.delete(
    `/api/registrations/${id}`
  );
};