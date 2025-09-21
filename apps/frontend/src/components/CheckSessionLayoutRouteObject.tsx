import React, { type JSX, useEffect } from 'react';
import {
  useLoaderData,
  useLocation,
  useNavigate,
  useOutletContext,
} from 'react-router';
import { NAVIGATE } from '../utils/navigate';
/**
 * typeについて
 * @typedef { Object } ComponentProps
 * @property { React.ReactNode } children 表示したいページのindexコンポーネント
 */
type ComponentProps = {
  children: React.ReactNode;
};

/**
 * Layoutを使うRouteObject用セッション確認コンポーネント\
 * RouteObjectのloaderにセッション確認の返り値必須\
 * \
 * セッション確認を行いステータスコード200が返ってくれば子コンポーネントのレンダリングを行う\
 * ステータスコード200以外が返ってきた場合は任意のページに遷移する
 * @param { React.ReactNode } children 表示したいページのindexコンポーネント
 * @returns { JSX.Element } 子コンポーネントを返す
 */
const CheckSessionLayoutRouteObject = ({
  children,
}: ComponentProps): JSX.Element => {
  const loaderdata = useLoaderData();
  const location = useLocation();
  const navigate = useNavigate();
  /**
   * Layout.tsxからsetPathnameを受け取る
   */
  const setPathname =
    useOutletContext<React.Dispatch<React.SetStateAction<string>>>();
  /**
   * セッション確認の結果をもとに処理をする
   * ステータスコード200の場合、Layout.tsxから受け取ったステートを更新する
   * ステータスコード200の以外場合、ページ遷移する
   */
  useEffect(() => {
    try {
      switch (loaderdata.statusCode) {
        case 401:
          navigate(NAVIGATE.U01);
          return;
        case 500:
          navigate(NAVIGATE.E01);
          return;
        case 200:
          setPathname(location.pathname);
          return;
        default:
          throw new Error();
      }
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      navigate(NAVIGATE.E01);
      return;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname, loaderdata.statusCode]);

  return <>{loaderdata.statusCode == 200 && children}</>;
};

export default CheckSessionLayoutRouteObject;
