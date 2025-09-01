"use client";

import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';

import { DateRange, Range, RangeKeyDict } from "react-date-range";

interface CalendarProps {
    value: Range;
    onChange: (value: RangeKeyDict) => void; // Fixed typo
    disabledDates?: Date[] // Fixed typo
}

const Calendar: React.FC<CalendarProps> = ({
    value,
    onChange, // Fixed typo
    disabledDates // Fixed typo
}) => {
    return (
        <DateRange
            rangeColors={["#262626"]}
            ranges={[value]}
            date={new Date()}
            onChange={onChange} // Fixed typo
            direction='vertical'
            showDateDisplay={false}
            minDate={new Date()}
            disabledDates={disabledDates} // Fixed typo
        />
    );
}

export default Calendar;