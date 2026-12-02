import React from 'react';
import styles from './oledscreen.module.css';

type OledScreenProps = {
	src: string;
	alt: string;
	caption?: string;
};

export default function OledScreen({ src, alt, caption }: OledScreenProps) {
	return (
		<figure className={styles.oled}>
			<img className={styles.screen} src={src} alt={alt} width={256} height={128} />
			{caption && <figcaption className={styles.caption}>{caption}</figcaption>}
		</figure>
	);
}
