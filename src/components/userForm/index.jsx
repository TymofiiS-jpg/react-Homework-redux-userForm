import { connect } from "react-redux";
import { setUserInfo } from "../../redux/actions";
import { useForm } from "react-hook-form";
import styles from "./styles.module.css";
const UserForm = ({ setUserInfo }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    setUserInfo(data.name, data.status);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <h2 className={styles.title}>Change user data</h2>

      <div className={styles.field}>
        <label className={styles.label}>Name:</label>
        <input
          className={styles.input}
          {...register("name", { required: true })}
        />
        {errors.name && <p className={styles.error}>Enter your name</p>}
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Status:</label>
        <input
          className={styles.input}
          {...register("status", { required: true })}
        />
        {errors.status && <p className={styles.error}>Enter your status</p>}
      </div>

      <button className={styles.button} type="submit">
        Reset
      </button>
    </form>
  );
};

export default connect(null, { setUserInfo })(UserForm);
