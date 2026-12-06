import { useEffect, useState } from "react";

import Loader from "../Loader/Loader";
import LastViewedCard from "../LastViewedCard/LastViewedCard";

import { useLastViewed } from "../../contexts/LastViewedContext";

import styles from "./LastViewed.module.css";
import useFetchIds from "../../hooks/useFetchIds";

export default function LastViewed() {
  const { lastViewedCards } = useLastViewed();

  const [data, loading] = useFetchIds(lastViewedCards);

  const isEmptyData = data.length === 0;

  return (
    <div className={styles.lastViewed}>
      <h2 className={styles.title}>Last viewed</h2>
      {isEmptyData ? (
        <p style={{ textAlign: "center" }}>Click the card to display last viewed cards</p>
      ) : loading ? (
        <Loader />
      ) : (
        <ul className={styles.wrapper}>
          {data.map((card) => (
            <LastViewedCard card={card} isEmptyData={isEmptyData} key={card.id} />
          ))}
        </ul>
      )}
    </div>
  );
}
