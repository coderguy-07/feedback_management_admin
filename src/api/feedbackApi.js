import axios from './axios';

export const feedbackApi = {
    getFeedbacks: async (params = {}) => {
        const response = await axios.get('/feedbacks', { params });
        return response.data;
    },

    getFeedbackDetail: async (id) => {
        const response = await axios.get(`/feedbacks/${id}`);
        return response.data;
    },

    reviewFeedback: async (id, status) => {
        const response = await axios.patch(`/feedbacks/${id}/review`, { status });
        return response.data;
    },

    getFilterOptions: async () => {
        const response = await axios.get('/filters/options');
        return response.data;
    },

    exportCSV: async (params = {}) => {
        // Calculate timezone offset in minutes
        // getTimezoneOffset() returns minutes BEHIND UTC, so negate it
        // For IST (UTC+5:30), getTimezoneOffset() returns -330, so we negate to +330
        const timezoneOffset = -new Date().getTimezoneOffset();

        const response = await axios.get('/feedbacks/export/csv', {
            params: {
                ...params,
                timezone_offset: timezoneOffset
            },
            responseType: 'blob'
        });
        return response;
    },

    updateWorkflowStatus: async (id, status, assignedTo = null, comments = null) => {
        const payload = { status, assignedTo, comments };
        const response = await axios.patch(`/feedbacks/${id}/workflow`, payload);
        return response.data;
    },

    getFieldOfficers: async (branchCode) => {
        const response = await axios.get('/users/fo', { params: { branchCode } });
        return response.data;
    }
};
