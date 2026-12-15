export async function loginUser(loginPage, data, route)
{
    await loginPage.navigate(route);

    await loginPage.login(
        data.email,
        data.password
    );
}