import Opportunity from "../../../backend/models/Opportunity";
import { axiosInstance } from "./axiosInstance";

export const addOpportunity = async(OpportunityData) => {
    const response = await axiosInstance.post('/admin/post-opportunities', OpportunityData);
    console.log('Opportunity is added by the admin:', response.data);
    return response.data;
}
export const fetchAllOpportunities = async() => {
    const response = await axiosInstance.get('/admin/fetch-opportunities');
    console.log('All pportunities has been fetched by the user:',response.data);
    return response.data;
}   