import {
  Image as NativeImage,
  Pressable as NativePressable,
  Text as NativeText,
  View as NativeView,
} from "react-native";

const viewRoles = {
  header: "banner",
  nav: "navigation",
  main: "main",
  footer: "contentinfo",
};

function classData(className) {
  return { dataSet: { wwClass: className || "ww-inherit" } };
}

export function View({ as, className = "", children, ...props }) {
  return (
    <NativeView
      {...props}
      {...classData(className)}
      role={props.role ?? viewRoles[as]}
    >
      {children}
    </NativeView>
  );
}

export function Text({ as, className = "", children, ...props }) {
  const headingLevel = as?.match(/^h([1-6])$/)?.[1];
  return (
    <NativeText
      {...props}
      {...classData(className)}
      role={headingLevel ? "heading" : props.role}
      aria-level={headingLevel}
    >
      {children}
    </NativeText>
  );
}

export function Pressable({ className = "", children, ...props }) {
  return (
    <NativePressable {...props} {...classData(className)}>
      {children}
    </NativePressable>
  );
}

export function Image({ className = "", ...props }) {
  return <NativeImage {...props} {...classData(className)} />;
}

