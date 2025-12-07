import React from "react";
import { connect } from "react-redux";
import styles from "./styles.module.css";
const User = ({ name, status }) => {
  return (
    <div className={styles.userCard}>
      <h2 className={styles.title}>Information about user</h2>

      <p className={styles.text}>
        <strong>Name:</strong> {name}
      </p>
      <p className={styles.text}>
        <strong>Status:</strong> {status}
      </p>
    </div>
  );
};

const mapStateToProps = (state) => ({
  name: state.name,
  status: state.status,
});

export default connect(mapStateToProps)(User);
