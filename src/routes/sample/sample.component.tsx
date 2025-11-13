import { useNavigate } from 'react-router-dom';
import { getAllSampleStyles } from './sample.styles'

interface ISampleProps {}

const Sample = ({}: ISampleProps) => {
    const styles = getAllSampleStyles();
    const navigate = useNavigate();
    
    const onButtonClick = (): void => {
        navigate('/', {replace: true})
    }

    return (
        <>
            <div className={styles.div}>Sample</div>
            <button className={styles.button} onClick={onButtonClick}>Return</button>
        </>
    );
};

export default Sample;