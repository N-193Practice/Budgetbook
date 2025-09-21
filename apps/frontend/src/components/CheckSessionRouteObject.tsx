import React, { type JSX, useEffect } from 'react';
import { useLoaderData, useLocation, useNavigate } from 'react-router';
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
 * Layoutをを使わないRouteObject用セッション確認コンポーネント\
 * RouteObjectのloaderにセッション確認の返り値必須\
 * \
 * ステータスコード200が返ってくれば、ログイン済みとみなしホーム画面に遷移する\
 * 主にログイン画面・新規登録画面で利用する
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
   * セッション確認の結果をもとに処理をする
   */
  useEffect(() => {
    try {
      switch (loaderdata.statusCode) {
        case 200:
          navigate(NAVIGATE.B01);
          return;
        case 500:
          navigate(NAVIGATE.E01);
          return;
        case 401:
          break;
        default:
          throw new Error();
      }
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      navigate(NAVIGATE.E01);
      return;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  return <>{loaderdata.statusCode == 401 && children}</>;
};

export default CheckSessionLayoutRouteObject;
