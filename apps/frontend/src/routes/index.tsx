import type { RouteObject } from 'react-router';
import Layout from '../components/Layout';
import BudgetbookList from '../scenarios/BudgetbookList';
import EditUser from '../scenarios/EditUser';
import Home from '../scenarios/Home';
import Leave from '../scenarios/Leave';
import Login from '../scenarios/Login';
import Mypage from '../scenarios/Mypage';
import OtherError from '../scenarios/OtherError';
import Register from '../scenarios/Register';
import RegisterBudgetbook from '../scenarios/RegisterBudgetbook';
import ServerError from '../scenarios/ServerError';
import CheckSessionRouteObject from '../components/CheckSessionRouteObject';
import CheckSessionLayoutRouteObject from '../components/CheckSessionLayoutRouteObject';
import checkSession from '../utils/api/checkSession';

const routes: RouteObject[] = [
  // Layoutを使わないルート
  {
    path: '/login',
    HydrateFallback: () => null,
    errorElement: <ServerError />,
    loader: async () => {
      return await checkSession();
    },
    element: (
      <CheckSessionRouteObject>
        <Login />
      </CheckSessionRouteObject>
    ),
  },
  {
    path: '/register',
    HydrateFallback: () => null,
    errorElement: <ServerError />,
    loader: async () => {
      return await checkSession();
    },
    element: (
      <CheckSessionRouteObject>
        <Register />
      </CheckSessionRouteObject>
    ),
  },
  {
    path: '/server-error',
    HydrateFallback: () => null,
    element: <ServerError />,
  },
  {
    path: 'error',
    HydrateFallback: () => null,
    element: <OtherError />,
  },
  {
    path: '/leave',
    HydrateFallback: () => null,
    element: <Leave />,
  },
  // Layoutを使うルート
  {
    element: <Layout />,
    errorElement: <ServerError />,
    children: [
      {
        path: '/',
        loader: async () => {
          return await checkSession();
        },
        HydrateFallback: () => null,
        element: (
          <CheckSessionLayoutRouteObject>
            <Home />
          </CheckSessionLayoutRouteObject>
        ),
      },
      {
        path: '/mypage',
        loader: async () => {
          return await checkSession();
        },
        HydrateFallback: () => null,
        element: (
          <CheckSessionLayoutRouteObject>
            <Mypage />
          </CheckSessionLayoutRouteObject>
        ),
      },
      {
        path: '/edit-user',
        HydrateFallback: () => null,
        loader: async () => {
          return await checkSession();
        },
        element: (
          <CheckSessionLayoutRouteObject>
            <EditUser />
          </CheckSessionLayoutRouteObject>
        ),
      },
      {
        path: '/budgetbook-list',
        HydrateFallback: () => null,
        loader: async () => {
          return await checkSession();
        },
        element: (
          <CheckSessionLayoutRouteObject>
            <BudgetbookList />
          </CheckSessionLayoutRouteObject>
        ),
      },
      {
        path: '/register-budgetbook',
        HydrateFallback: () => null,
        loader: async () => {
          return await checkSession();
        },
        element: (
          <CheckSessionLayoutRouteObject>
            <RegisterBudgetbook />
          </CheckSessionLayoutRouteObject>
        ),
      },
    ],
  },
];

export default routes;
