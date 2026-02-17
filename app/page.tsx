'use client';
import {useState} from 'react';
import styles from './Modalstyles.module.css'

export default function Page() {
  const [isOpen, setIsOpen] = useState(false);

  return (
   <>

    <main className={styles.mainContainer}>
      <h1>Modal Tutorial</h1>
      <button className={styles.openBtn} onClick={() => setIsOpen(!isOpen)}>Open Modal</button>

      {isOpen && (
        <div className={styles.overlay}>
          <div className={styles.modalContent}>
            <h1>Mega Modal</h1>
            <img src="sample.png"/>
            <button className={styles.closeBtn} onClick={() => setIsOpen(!isOpen)}>
              Close Modal
            </button>
          </div>
        </div>
      )}

    </main>
   </>
  );
}