import frappe

def execute():
    doctype_name = "Library"
    fieldname = "custom_abc"

    # Get the Custom Field record name
    field = frappe.db.get_value("Custom Field", {"dt": doctype_name, "fieldname": fieldname}, "name") # type: ignore
    # print("Found Custom Field:", field)

    if field:
        # Convert from Check → Select
        frappe.db.set_value("Custom Field", field, "fieldtype", "Select") # type: ignore

        # Define options for the Select field
        # You can add your own values separated by newlines
        select_options = "Yes\nNo"
        frappe.db.set_value("Custom Field", field, "options", select_options) # type: ignore

        # Commit optional (Frappe will auto-commit)
        frappe.db.commit() # type: ignore

        print(f"✅ Field '{fieldname}' in '{doctype_name}' converted from Check → Select with options: {select_options}")
    else:
        print(f"⚠️ Field '{fieldname}' not found in '{doctype_name}'.")
