import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const request = fetchBaseQuery({ baseUrl: '/api' });

// When the session ends, check "me" again so the login screen opens.
async function baseQuery(args, store, extra) {
  const result = await request(args, store, extra);
  const isAuthCall = ['me', 'login'].includes(store.endpoint);
  if (result.error?.status === 401 && !isAuthCall) store.dispatch(api.util.invalidateTags(['Me']));
  return result;
}

const get = (url) => ({ query: (params) => ({ url, params }), providesTags: ['Data'] });
const getById = (path) => ({ query: (id) => path(id), providesTags: ['Data'] });
// Sends JSON or, for forms with a PDF, FormData.
const send = (method, path) => ({
  query: ({ id, sub, body, ...rest } = {}) => ({ url: path(id, sub), method, body: body ?? rest }),
  invalidatesTags: (_result, error) => (error ? [] : ['Data']),
});

export const api = createApi({
  baseQuery,
  tagTypes: ['Me', 'Data'],
  refetchOnMountOrArgChange: 30,
  endpoints: (b) => ({
    me: b.query({ query: () => '/auth/me', providesTags: ['Me'] }),
    login: b.mutation({ query: (body) => ({ url: '/auth/login', method: 'POST', body }) }),
    logout: b.mutation({ query: () => ({ url: '/auth/logout', method: 'POST' }) }),
    changePassword: b.mutation(send('POST', () => '/auth/password')),

    dashboard: b.query(get('/dashboard')),
    flow: b.query(get('/dashboard/flow')),
    activities: b.query(get('/activities')),
    search: b.query(get('/search')),
    notifications: b.query(get('/notifications')),
    markRead: b.mutation(send('POST', () => '/notifications/read')),

    committees: b.query(get('/committees')),
    committeeOptions: b.query(get('/committees/options')),
    committee: b.query(getById((id) => `/committees/${id}`)),
    createCommittee: b.mutation(send('POST', () => '/committees')),
    updateCommittee: b.mutation(send('PUT', (id) => `/committees/${id}`)),
    addMember: b.mutation(send('POST', (id) => `/committees/${id}/members`)),
    removeMember: b.mutation(send('DELETE', (id, sub) => `/committees/${id}/members/${sub}`)),

    meetings: b.query(get('/meetings')),
    todaysMeetings: b.query(get('/meetings/today')),
    meeting: b.query(getById((id) => `/meetings/${id}`)),
    createMeeting: b.mutation(send('POST', () => '/meetings')),
    updateMeeting: b.mutation(send('PUT', (id) => `/meetings/${id}`)),
    sendAgenda: b.mutation(send('POST', (id) => `/meetings/${id}/send`)),
    publishAgenda: b.mutation(send('POST', (id) => `/meetings/${id}/publish`)),
    saveAttendance: b.mutation(send('PUT', (id) => `/meetings/${id}/attendance`)),
    addResolution: b.mutation(send('POST', (id) => `/meetings/${id}/resolutions`)),
    removeResolution: b.mutation(send('DELETE', (id, sub) => `/meetings/${id}/resolutions/${sub}`)),
    saveMom: b.mutation(send('PUT', (id) => `/meetings/${id}/mom`)),
    completeMeeting: b.mutation(send('POST', (id) => `/meetings/${id}/complete`)),
    saveReport: b.mutation(send('POST', (id) => `/meetings/${id}/report`)),
    createSummary: b.mutation(send('POST', (id) => `/meetings/${id}/summary`)),

    tasks: b.query(get('/tasks')),
    task: b.query(getById((id) => `/tasks/${id}`)),
    createTask: b.mutation(send('POST', () => '/tasks')),
    addUpdate: b.mutation(send('POST', (id) => `/tasks/${id}/updates`)),
    reviewTask: b.mutation(send('POST', (id) => `/tasks/${id}/review`)),

    documents: b.query(get('/documents')),
    addDocument: b.mutation(send('POST', () => '/documents')),
    summariseFile: b.mutation({ query: (key) => ({ url: `/files/${key}/summary`, method: 'POST' }) }),

    report: b.query(getById((kind) => `/reports/${kind}`)),
    handovers: b.query(get('/handovers')),
    handoverPreview: b.query(getById((id) => `/handovers/preview/${id}`)),
    createHandover: b.mutation(send('POST', () => '/handovers')),

    users: b.query(get('/users')),
    addUser: b.mutation(send('POST', () => '/users')),
    resetPassword: b.mutation(send('POST', (id) => `/users/${id}/password`)),
    setActive: b.mutation(send('PUT', (id) => `/users/${id}/active`)),
  }),
});
