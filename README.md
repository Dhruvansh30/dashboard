# College Sales Dashboard

A responsive web-based dashboard for tracking sales metrics and meeting records. The dashboard displays various charts and allows users to add and update data through interactive modals.

## Features

- Meetings Record tracking with line chart visualization
- Amount Proposed chart showing campaign budgets
- Deals Created counter with bar chart
- Meeting Type distribution (Physical, Virtual, Telephonic) as pie chart
- Meeting Stages tracking with line chart
- Meeting Approval Status (Approved, Disapproved, Pending) as doughnut chart
- Interactive add buttons for each card
- Modal forms for data entry
- Real-time chart updates
- Search functionality in dashboard header

## File Structure

- `index.html` - Main HTML structure with modals for data entry
- `script.js` - JavaScript logic for chart creation, data management, and interactivity
- `style.css` - Styling for dashboard layout, cards, modals, and charts
- `README.md` - Project documentation

## How to Use

1. Open `index.html` in a web browser
2. Click the "+ Add" button on any card to open the data entry modal
3. Fill in the required fields in the modal form
4. Click "Add Data" to submit
5. The chart on the card will update automatically with the new data
6. Use the search bar at the top to filter dashboard content

## Chart Types

- Line Charts: Meetings Record, Meeting Stages
- Bar Charts: Amount Proposed, Deals Created
- Pie Chart: Meeting Type distribution
- Doughnut Chart: Meeting Approval Status

## Technologies Used

- HTML5 for structure
- CSS3 for styling and animations
- JavaScript for interactivity and logic
- Chart.js library for data visualization

## Data Entry Examples

- Meetings Record: Add a day and number of meetings
- Amount Proposed: Add campaign name and amount
- Deals Created: Enter number of deals
- Meeting Type: Select type and add count
- Meeting Stages: Add stage name and meeting count
- Approval Status: Select status and add count

## Notes

- All data is stored in browser memory and will reset on page refresh
- The dashboard uses a responsive grid layout for different screen sizes
- Modals close automatically after data submission
- Click outside a modal to close it without saving
