import frappe

def execute():
    doctype_name = "Library"
    fieldname = "custom_abc"

    field = frappe.db.get_value("Custom Field", {"dt": doctype_name, "fieldname": fieldname}, "name") # type: ignore
    if field:
        frappe.db.set_value("Custom Field", field, "fieldtype", "Select") # type: ignore
        select_options = "Yes\nNo"
        frappe.db.set_value("Custom Field", field, "options", select_options) # type: ignore
        frappe.db.commit() # type: ignore
        print(f"✅ Field '{fieldname}' in '{doctype_name}' converted from Check → Select with options: {select_options}")
    else:
        print(f"⚠️ Field '{fieldname}' not found in '{doctype_name}'.")
