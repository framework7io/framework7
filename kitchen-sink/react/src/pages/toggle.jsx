import React from 'react';
import { Navbar, Page, BlockTitle, List, ListItem, Toggle } from 'framework7-react';

const ControlledToggle = () => {
  const [checked, setChecked] = React.useState(false);

  return <Toggle checked={checked} onToggleChange={setChecked} />;
};

export default () => (
  <Page>
    <Navbar title="Toggle" backLink></Navbar>
    <BlockTitle>Super Heroes</BlockTitle>
    <List simpleList strong inset dividersIos>
      <ListItem>
        <span>Batman</span>
        <Toggle defaultChecked />
      </ListItem>
      <ListItem>
        <span>Aquaman</span>
        <Toggle defaultChecked color="blue" />
      </ListItem>
      <ListItem>
        <span>Superman</span>
        <Toggle defaultChecked color="red" />
      </ListItem>
      <ListItem>
        <span>Hulk</span>
        <Toggle color="green" />
      </ListItem>
      <ListItem>
        <span>Spiderman (Disabled)</span>
        <Toggle disabled />
      </ListItem>
      <ListItem>
        <span>Ironman (Disabled)</span>
        <Toggle defaultChecked disabled />
      </ListItem>
      <ListItem>
        <span>Thor</span>
        <Toggle defaultChecked color="orange" />
      </ListItem>
      <ListItem>
        <span>Wonder Woman</span>
        <Toggle color="pink" />
      </ListItem>
    </List>
    <BlockTitle>Controlled Toggle</BlockTitle>
    <List simpleList strong inset>
      <ListItem>
        <span>Notifications</span>
        <ControlledToggle />
      </ListItem>
    </List>
  </Page>
);
