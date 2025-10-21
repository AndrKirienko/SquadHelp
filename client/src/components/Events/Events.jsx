import classNames from 'classnames';
import React, { useState } from 'react';
import { connect } from 'react-redux';
import withRouter from '../../hocs/withRouter';
import NotFound from '../NotFound/NotFound';
import CONSTANTS from './../../constants';
import styles from './Events.module.sass';
import EventsForm from './EventsForm/EventsForm';
import EventsList from './EventsList/EventsList';

const { CUSTOMER } = CONSTANTS;

const Events = props => {
  const [isCreate, setIsCreate] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [editingIndex, setEditingIndex] = useState(null);

  const { role } = props.userStore.data;

  const toggleCreate = () => {
    setIsCreate(prev => !prev);
  };

  const editEvent = (event, index) => {
    setIsCreate(true);
    setEditingEvent(event);
    setEditingIndex(index);
  };

  return role === CUSTOMER ? (
    <div className={styles.eventsContainer}>
      <button
        onClick={toggleCreate}
        className={classNames(
          styles.toggleEventBtn,
          isCreate ? 'fa-solid fa-arrow-left' : 'far fa-edit'
        )}
        title={isCreate ? 'Return to the events' : 'Create an event'}
      ></button>
      {isCreate ? (
        <EventsForm
          event={editingEvent}
          index={editingIndex}
          onBack={toggleCreate}
        />
      ) : (
        <EventsList onEdit={editEvent} />
      )}
    </div>
  ) : (
    <NotFound />
  );
};

const mapStateToProps = state => {
  const { userStore } = state;
  return { userStore };
};

export default connect(mapStateToProps)(withRouter(Events));
